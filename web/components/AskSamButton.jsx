"use client";

import Arrow from "@/components/ui/Arrow";

/** Opens the chat window, which listens for this event (see Chatbot.jsx). */
export default function AskSamButton() {
  return (
    <button
      type="button"
      className="btn"
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new CustomEvent("open-ask-sam"))}
    >
      Ask Sam ChatBot (Beta)
      <Arrow />
    </button>
  );
}
