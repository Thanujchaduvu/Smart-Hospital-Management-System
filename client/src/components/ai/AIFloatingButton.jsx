import { useRef, useState } from "react";
import { FaCommentMedical } from "react-icons/fa";
import AIChatPopup from "./AIChatPopup";
import "./assistant.css";

export default function AIFloatingButton() {
  const [open, setOpen] = useState(false);
  const launcher = useRef(null);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className="assistant-launcher"
        aria-expanded={open}
        aria-controls="health-assistant"
        onClick={() => open ? close() : setOpen(true)}
      >
        <FaCommentMedical aria-hidden="true" />
        Health assistant
      </button>
      <AIChatPopup open={open} close={close} />
    </>
  );
}
