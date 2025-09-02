import React, { useState, useEffect } from "react";
import classNames from "classnames";
import styles from "./styles.module.scss";
import { AiOutlineClose } from "react-icons/ai";
import ChatLogo from "public/visa-chat/logo";
import Cross from "public/visa-chat/cross";

const VisaAnalyticsChat = () => {
  const [open, setOpen] = useState(false);
  const [showChatBtn, setShowChatBtn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowChatBtn(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.chatWidgetContainer}>
      <div
        className={classNames(styles.iframeWrapper, { [styles.open]: open })}
      >
        <iframe
          src="https://test-visa-chat.connectiu.com/iframe"
          allow="clipboard-write"
          title="Visa Analytics"
          className={styles.iframe}
        ></iframe>
      </div>
      <div className={classNames(styles.floatBtn)}>
        {showChatBtn && !open && (
          <div className={classNames(styles.chatBtn, styles.chatBtnOpen)}>
            <span>Welcome, Chat with our AI Visa Assistant!</span>
            <button
              className={styles.chatBtnClose}
              aria-label="Close chat button"
              onClick={() => setShowChatBtn(false)}
            >
              <Cross />
            </button>
          </div>
        )}
        <button
          className={classNames(styles.fab, { [styles.open]: open })}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close chat" : "Open chat"}
        >
          {open ? <Cross /> : <ChatLogo />}
        </button>
      </div>
    </div>
  );
};

export default VisaAnalyticsChat;
