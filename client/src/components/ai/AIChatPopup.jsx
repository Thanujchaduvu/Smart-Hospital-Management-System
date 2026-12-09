import { useEffect, useRef, useState } from "react";
import { FaCommentMedical, FaPaperPlane, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import api from "../../services/api";

const maxQuestionLength = 1200;
const appointmentQuestion = "What should I bring to my appointment?";
const appointmentChecklist = [
  "Appointment checklist",
  "• Appointment confirmation and any identification or coverage information the clinic asked for",
  "• A current list of medications and allergies",
  "• Any relevant reports or referral letters the clinic requested",
  "• The questions you want to ask your care team",
  "If the clinic gave you preparation instructions, follow those instructions or call the clinic to confirm.",
].join("\n");
const suggestions = [
  appointmentQuestion,
  "What questions should I ask my pharmacist?",
  "What do common blood test terms mean?",
];

export default function AIChatPopup({ open, close }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [failure, setFailure] = useState(null);
  const field = useRef(null);
  const thread = useRef(null);
  const request = useRef(null);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [open, messages, pending, failure]);

  useEffect(() => () => request.current?.abort(), []);

  async function send(question) {
    if (!question.trim() || request.current) return;

    setDraft("");
    setFailure(null);
    if (question.toLowerCase().replace(/\?$/, "") === appointmentQuestion.toLowerCase().slice(0, -1)) {
      setMessages((previous) => [...previous,
        { role: "user", text: question },
        { role: "model", text: appointmentChecklist },
      ]);
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setPending(question);

    try {
      const history = messages.slice(-8).map(({ role, text }) => ({
        role,
        text: role === "model" ? text.slice(0, 2500) : text,
      }));
      const { data } = await api.post("/ai/chat", { message: question, history }, {
        signal: controller.signal,
        timeout: 30000,
      });
      if (controller.signal.aborted) return;
      setMessages((previous) => [...previous,
        { role: "user", text: question },
        { role: "model", text: data.reply },
      ]);
    } catch (error) {
      if (controller.signal.aborted) return;
      const status = error.response?.status;
      let message = error.response?.data?.message || "Could not reach the assistant. Check your connection and retry.";
      if (status === 401) message = "Your session ended. Sign in again to use the assistant.";
      const timedOut = status === 504 || error.code === "ECONNABORTED";
      if (timedOut) message = "The assistant took too long to respond. You can retry or book an appointment.";
      setFailure({ question, message, canBook: timedOut || status === 503 });
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending("");
      }
    }
  }

  function reset() {
    request.current?.abort();
    request.current = null;
    setPending("");
    setFailure(null);
    setMessages([]);
    setDraft("");
    field.current?.focus();
  }

  function populate(question) {
    setDraft(question);
    field.current?.focus();
  }

  return (
    <section
      id="health-assistant"
      className="assistant-panel"
      aria-labelledby="assistant-heading"
      hidden={!open}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <header className="assistant-header">
        <span className="assistant-icon"><FaCommentMedical aria-hidden="true" /></span>
        <div className="assistant-title">
          <h2 id="assistant-heading">Health assistant</h2>
          <p>General health information</p>
        </div>
        <button type="button" className="assistant-close" aria-label="Close assistant" onClick={close}>
          <FaTimes aria-hidden="true" />
        </button>
      </header>

      <div className="assistant-actions">
        <p>For an emergency, call local emergency services.</p>
        <button type="button" onClick={reset} disabled={!messages.length && !pending && !failure && !draft}>
          New chat
        </button>
      </div>

      <div className="assistant-thread" ref={thread}>
        {!messages.length && !pending && !failure && (
          <div className="assistant-welcome">
            <h3>What would you like to understand?</h3>
            <p>Ask about medical terms or prepare questions for your care team.</p>
            <div className="assistant-suggestions">
              {suggestions.map((question) => (
                <button key={question} type="button" onClick={() => populate(question)}>{question}</button>
              ))}
            </div>
          </div>
        )}
        <div role="log" aria-label="Conversation" className="assistant-messages">
          {messages.map(({ role, text }, index) => (
            <div key={index} className={`assistant-message assistant-message--${role}`}>
              <span className="sr-only">{role === "user" ? "You: " : "Assistant: "}</span>
              {text}
            </div>
          ))}
        </div>
        {(pending || failure) && <div className="assistant-message assistant-message--user">{pending || failure.question}</div>}
        {pending && <p className="assistant-status" role="status">Preparing a reply…</p>}
        {failure && (
          <div className="assistant-failure">
            <p role="alert">{failure.message}</p>
            {failure.canBook && (
              <Link className="hospital-link" to="/patient/book-appointment">Book an appointment</Link>
            )}
            <button type="button" onClick={() => send(failure.question)}>Retry</button>
          </div>
        )}
      </div>

      <form className="assistant-form" onSubmit={(event) => {
        event.preventDefault();
        void send(draft.trim());
      }}>
        <label className="sr-only" htmlFor="assistant-question">Your health question</label>
        <div className="assistant-composer">
          <textarea
            ref={field}
            id="assistant-question"
            rows={2}
            maxLength={maxQuestionLength}
            placeholder="Ask a general health question"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-describedby="assistant-privacy"
          />
          <button type="submit" aria-label="Send question" disabled={Boolean(pending) || !draft.trim()}>
            <FaPaperPlane aria-hidden="true" />
          </button>
        </div>
        <p id="assistant-privacy">AI questions are sent to Gemini. Leave out names, IDs, and medical records.</p>
      </form>
    </section>
  );
}
