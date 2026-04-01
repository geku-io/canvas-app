import React from "react";
import styles from "./Button.module.css";

interface IProps {
   children?: React.ReactNode;
   isActive?: boolean;
   clickHandler?: () => void;
}

const Button = ({ children, clickHandler, isActive = false }: IProps) => {
   return (
      <button
         type="button"
         className={`${styles.btn} ${isActive ? styles._active : ""}`}
         onClick={clickHandler}
      >
         {children}
      </button>
   );
};

export default Button;
