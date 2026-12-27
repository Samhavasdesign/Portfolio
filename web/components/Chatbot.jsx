"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { CHAT_LIMITS } from "@/lib/chatLimits";
import { trapFocus } from "@/lib/trapFocus";
import Arrow from "@/components/ui/Arrow";

const SUGGESTED_PROMPTS = [
  "What’s your most impactful project?",
  "What does working with you look like?",
  "What kind of problems do you love solving?",
  "What have you built in your Lab?",
];

const TARGET_MIN_CHARS = 300;
const TARGET_MAX_CHARS = 600;
const SOFT_MAX_CHARS = 900;
const ABSOLUTE_MAX_CHARS = 1200;

/** A sentence ends at punctuation followed by a space, so "26.9%" and email addresses stay whole. */
function splitSentences(text) {
  const matches = text.match(/\S[\s\S]*?(?:[.!?]+["'”’)]*(?=\s|$)|$)/g);
  if (!matches) return [];
  return matches.map((item) => item.trim()).filter(Boolean);
}

function normalizeReply(text) {
  const lines = text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.join(" ");
}

function formatIntoShortParagraphs(text) {
  const sentences = splitSentences(text);
  if (sentences.length === 0) return text.trim();

  const chunks = [];
  for (let i = 0; i < sentences.length; i += 2) {
    chunks.push(sentences.slice(i, i + 2).join(" "));
  }
  return chunks.join("\n\n").trim();
}

function clampToCompleteThought(text, limit) {
  const sentences = splitSentences(text);
  if (sentences.length === 0) return text.slice(0, limit).trim();

  let out = "";
  for (const sentence of sentences) {
    const candidate = out ? `${out} ${sentence}` : sentence;
    if (candidate.length > limit) break;
    out = candidate;
  }
  return out || sentences[0];
}

function looksLikeYes(text) {
  return /^(yes|yeah|yep|sure|ok|okay|please|go ahead|do it|sounds good)\b/i.test(text.trim());
}

function isDirectFollowUp(text) {
  return /\?$/.test(text.trim());
}

function hasFollowUpPrompt(text) {
  return /want me to go deeper\??$/i.test(text.trim());
}

function finalizeAssistantReply(rawReply, userText, previousAssistantText) {
  let reply = normalizeReply(rawReply);
  let intentionallyShortened = false;

  if (reply.length > SOFT_MAX_CHARS) {
    intentionallyShortened = true;
    const targetLimit = Math.min(SOFT_MAX_CHARS, ABSOLUTE_MAX_CHARS - 40);
    reply = clampToCompleteThought(reply, targetLimit);
  }

  if (reply.length > ABSOLUTE_MAX_CHARS) {
    intentionallyShortened = true;
    reply = clampToCompleteThought(reply, ABSOLUTE_MAX_CHARS);
  }

  if (!/[.!?]$/.test(reply)) {
    reply = `${reply}.`;
  }

  reply = formatIntoShortParagraphs(reply);

  const shouldAddFollowUp =
    intentionallyShortened &&
    !looksLikeYes(userText) &&
    !isDirectFollowUp(userText) &&
    !hasFollowUpPrompt(previousAssistantText || "") &&
    !hasFollowUpPrompt(reply);

  if (shouldAddFollowUp) {
    const withFollowUp = `${reply}\n\nWant me to go deeper?`;
    if (withFollowUp.length <= ABSOLUTE_MAX_CHARS) {
      reply = withFollowUp;
    }
  }

  if (reply.length > ABSOLUTE_MAX_CHARS) {
    reply = clampToCompleteThought(reply, ABSOLUTE_MAX_CHARS);
  }

  if (reply.length < TARGET_MIN_CHARS && splitSentences(reply).length > 2) {
    reply = formatIntoShortParagraphs(reply);
  }

  if (reply.length > TARGET_MAX_CHARS && reply.length <= SOFT_MAX_CHARS) {
    reply = formatIntoShortParagraphs(reply);
  }

  return reply;
}

const EMAIL = "samhavasdesign@gmail.com";

/** Turns the email address into a link wherever an answer mentions it. */
function withEmailLink(text) {
  return text.split(EMAIL).flatMap((part, index) =>
    index === 0 ? [part] : [<a key={index} href={`mailto:${EMAIL}`}>{EMAIL}</a>, part]
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isBrowsing, setIsBrowsing] = useState(false); // back on the suggested questions mid-chat
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);
  const panelRef = useRef(null);

  const hasChat = conversationHistory.length > 0;
  const showPrompts = !hasChat || isBrowsing;

  useEffect(() => {
    if (!isOpen || showPrompts) return;
    const list = messagesContainerRef.current;
    if (!list) return;
    if (conversationHistory.at(-1)?.role !== "assistant") {
      list.scrollTop = list.scrollHeight;
      return;
    }
    // Show a new answer from its start, under the question when that is short enough to fit too
    const answer = list.children[conversationHistory.length - 1];
    const question = answer.previousElementSibling;
    const start = question && question.offsetHeight < list.clientHeight / 3 ? question : answer;
    list.scrollTop += start.getBoundingClientRect().top - list.getBoundingClientRect().top - 16;
  }, [conversationHistory, isLoading, isOpen, showPrompts]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
      trapFocus(e, panelRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const onOpen = () => {
      openerRef.current = document.activeElement;
      setIsOpen(true);
      track("chat_toggle");
    };
    window.addEventListener("open-ask-sam", onOpen);
    return () => window.removeEventListener("open-ask-sam", onOpen);
  }, []);

  // Move focus into the chat when it opens, and back to the button that opened it when it closes.
  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    return () => openerRef.current?.focus?.();
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    track("chat_message");
    const nextHistory = [...conversationHistory, { role: "user", content: text }];
    setConversationHistory(nextHistory);
    setInputValue("");
    setIsBrowsing(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // An odd number, so it always starts with a question
          messages: nextHistory.slice(-CHAT_LIMITS.messages),
        }),
      });

      if (response.status === 429) {
        setConversationHistory((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "That’s a lot of questions! Give it a little while and try again, or email me at samhavasdesign@gmail.com.",
          },
        ]);
        return;
      }
      if (!response.ok) throw new Error(`Chat failed: ${response.status}`);

      const { reply: rawReply } = await response.json();
      const previousAssistantText = [...conversationHistory]
        .reverse()
        .find((entry) => entry.role === "assistant")?.content;
      const reply = finalizeAssistantReply(rawReply, text, previousAssistantText);
      const cleanReply = reply
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/\*(.*?)\*/g, "$1")
        .replace(/#{1,6}\s/g, "")
        .replace(/`(.*?)`/g, "$1")
        .replace(/^[\"]\s/gm, "")
        .replace(/\s[\"]\s/g, " ")
        .trim();
      setConversationHistory((prev) => [...prev, { role: "assistant", content: cleanReply }]);
    } catch (error) {
      setConversationHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I can’t answer right now. You can email me at samhavasdesign@gmail.com and I’ll get back to you.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          role="presentation"
          className="chatbot-backdrop"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {isOpen && (
        <div ref={panelRef} className="chatbot-panel" role="dialog" aria-modal="true" aria-label="Ask Sam chatbot">
          <div className="chatbot-header">
            <div>
              <h2 className="t-card">
                Ask Sam <span className="t-label">Beta</span>
              </h2>
              {hasChat ? (
                <button
                  type="button"
                  className="chatbot-switch"
                  disabled={isLoading}
                  onClick={() => setIsBrowsing(!isBrowsing)}
                >
                  {!isBrowsing && <Arrow className="arrow--back" />}
                  {isBrowsing ? "Back to chat" : "Suggested questions"}
                  {isBrowsing && <Arrow />}
                </button>
              ) : (
                <p className="t-small">Ask about my work or availability.</p>
              )}
            </div>
            <button
              type="button"
              className="btn btn--icon chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>

          {showPrompts && (
            <div className="chatbot-prompts">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chatbot-prompt-btn"
                  onClick={() => {
                    sendMessage(prompt);
                    // The question list goes away, so keep the keyboard inside the chat
                    requestAnimationFrame(() => messagesContainerRef.current?.focus());
                  }}
                >
                  {prompt}
                  <Arrow />
                </button>
              ))}
            </div>
          )}

          <div ref={messagesContainerRef} className="chatbot-messages" role="log" tabIndex={-1} hidden={showPrompts}>
            {conversationHistory.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={message.role === "user" ? "chatbot-msg-user" : "chatbot-msg-assistant"}
              >
                {message.role === "assistant" ? withEmailLink(message.content) : message.content}
              </div>
            ))}

            {isLoading && (
              <div className="chatbot-typing">
                <span className="sr-only">Writing an answer</span>
                <i />
                <i />
                <i />
              </div>
            )}
          </div>

          <div className="chatbot-input-row">
            <input
              ref={inputRef}
              className="chatbot-text-input"
              aria-label="Your question"
              maxLength={CHAT_LIMITS.question}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); sendMessage(inputValue); }
              }}
              placeholder="Ask me anything..."
            />
            <button
              type="button"
              className="btn btn--icon chatbot-send-btn"
              aria-label="Send"
              onClick={() => sendMessage(inputValue)}
            >
              <Arrow />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
