import React from "react";

import { LuEye, LuEyeClosed } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";

import styles from "./Input.module.scss";

export type InputProps = {
  type?: "text" | "password" | "email";
  placeholder?: string;
  clearable?: boolean;
};

export const Input: React.FC<InputProps> = ({
  type = "text",
  placeholder = "",
  clearable = false,
}) => {
  const [value, setValue] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClear = () => {
    setValue("");
  };

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className={styles.inputContainer}>
      <input
        className={styles.input}
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {isPassword && (
        <button
          type="button"
          className={styles.eyeButton}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <LuEye /> : <LuEyeClosed />}
        </button>
      )}

      {clearable && value && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClear}
        >
          <RxCross2 />
        </button>
      )}
    </div>
  );
};
