import React, { useEffect, useState } from "react";

import { RxCross2 } from "react-icons/rx";

import styles from "./Toast.module.scss";

export type ToastProps = {
  message: string;
  type?: "success" | "error" | "info";
  duration?: number;
  onClose?: () => void;
  closable?: boolean;
};

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 5000,
  onClose,
  closable = false,
}) => {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setClosing(true);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  useEffect(() => {
    if (!closing) return;

    const closeTimer = setTimeout(() => {
      onClose?.();
    }, 300);

    return () => clearTimeout(closeTimer);
  }, [closing, onClose]);

  const handleClose = () => {
    setClosing(true);
  };

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${
        closing ? styles.closing : styles.open
      }`}
    >
      <div className={styles.content}>
        <span>{message}</span>
        {closable && (
          <button className={styles.closeButton} onClick={handleClose}>
            <RxCross2 />
          </button>
        )}
      </div>
    </div>
  );
};
