"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import Arrow from "@/components/ui/Arrow";
import styles from "./ContactModal.module.css";

const EMAIL = "samhavasdesign@gmail.com";

/** A contact button ("Let's talk", "Get in touch") and the pop-up it opens: email address, copy button and a link to the visitor's email app. */
export default function ContactModal({ triggerClassName = "", triggerLabel, onOpen, onClose }) {
  const dialogRef = useRef(null);
  const copyRef = useRef(null);
  const emailRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | copied | failed

  useEffect(() => {
    if (status !== "copied") return undefined;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  // Leaving the page with the pop-up open must not leave scrolling locked
  useEffect(() => () => { document.body.style.overflow = ""; }, []);

  const open = () => {
    onOpen?.();
    setStatus("idle");
    dialogRef.current.showModal();
    copyRef.current.focus();
    document.body.style.overflow = "hidden";
  };

  const handleClose = () => {
    document.body.style.overflow = "";
    onClose?.();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
      track("contact_copy");
    } catch {
      // Copying is blocked: select the address so it can be copied by hand
      window.getSelection().selectAllChildren(emailRef.current);
      setStatus("failed");
    }
  };

  return (
    <>
      <button type="button" className={triggerClassName} aria-haspopup="dialog" onClick={open}>
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Let’s talk"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.header}>
            <h2 className="t-card">Let’s talk</h2>
            <button type="button" className="btn btn--icon" aria-label="Close" onClick={() => dialogRef.current.close()}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>
          <p className="t-small">Have a role, a project or a question? Send me an email.</p>
          <p ref={emailRef} className={styles.email}>{EMAIL}</p>
          <div className={styles.actions}>
            <button ref={copyRef} type="button" className="btn" onClick={copy}>
              {status === "copied" ? "Copied" : "Copy email"}
            </button>
            <a href={`mailto:${EMAIL}`} className="btn">
              Open email app
              <Arrow />
            </a>
          </div>
          <p className={status === "failed" ? `t-small ${styles.note}` : "sr-only"} role="status">
            {status === "copied" && "Email address copied"}
            {status === "failed" && "Couldn’t copy it for you. The address is selected, so you can copy it yourself."}
          </p>
        </div>
      </dialog>
    </>
  );
}
