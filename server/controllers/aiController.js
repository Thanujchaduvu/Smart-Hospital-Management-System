const { generateResponse } = require("../services/geminiService");

const maxQuestionLength = 1200;
const maxHistoryTurns = 8;
const maxReplyContextLength = 2500;

function isValidHistory(history) {
  return Array.isArray(history) &&
    history.length <= maxHistoryTurns &&
    history.length % 2 === 0 &&
    history.every((turn, index) => {
      const role = index % 2 === 0 ? "user" : "model";
      const maxLength = role === "user" ? maxQuestionLength : maxReplyContextLength;
      return turn?.role === role &&
        typeof turn.text === "string" &&
        turn.text.trim().length > 0 &&
        turn.text.length <= maxLength;
    });
}

exports.chatWithAI = async (req, res) => {
  const { message, history = [] } = req.body || {};
  if (typeof message !== "string" || !message.trim() || message.length > maxQuestionLength) {
    return res.status(400).json({ message: `Enter a question of up to ${maxQuestionLength} characters.` });
  }
  if (!isValidHistory(history)) {
    return res.status(400).json({ message: "The conversation history is invalid. Start a new chat to continue." });
  }

  const contents = [...history, { role: "user", text: message }].map(({ role, text }) => ({
    role,
    parts: [{ text: text.trim() }],
  }));

  try {
    const reply = await generateResponse(contents);
    res.json({ success: true, reply });
  } catch (error) {
    const status = Number(error.status);
    if (status === 429) {
      return res.status(429).json({ message: "The assistant is busy. Wait a moment and try again." });
    }
    if (error.name === "AbortError" || error.name === "TimeoutError" || status === 408 || status === 504) {
      return res.status(504).json({ message: "The assistant took too long to respond. Try again." });
    }
    if (error.code === "AI_EMPTY_REPLY") {
      return res.status(422).json({ message: "The assistant could not answer that question. Try phrasing it differently." });
    }
    console.error("Health assistant provider error", { status: status || undefined, code: error.code });
    return res.status(503).json({ message: "The assistant is temporarily unavailable. Try again later." });
  }
};
