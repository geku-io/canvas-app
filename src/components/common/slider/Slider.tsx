import React from "react";
import styles from "./Slider.module.css";
import { useGetCanvasCtx } from "../../../contexts/CanvasContext";

const Slider = () => {
   const canvasParams = useGetCanvasCtx();
   const MAX_SIZE = 20;
   const changeHanlder = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!canvasParams) return;
      const newValue = parseFloat(e.target.value);
      if (!isNaN(newValue)) {
         canvasParams.setSize(Math.min(MAX_SIZE, newValue));
      }
   };
   return (
      <div className={styles.slider}>
         <input
            id="size-field"
            className={styles["slider-field"]}
            value={canvasParams?.size}
            type="number"
            onChange={changeHanlder}
         />
         <input
            id="size-slider"
            className={styles["slider-item"]}
            value={canvasParams?.size}
            min={1}
            max={MAX_SIZE}
            step={1}
            type="range"
            onChange={changeHanlder}
         />
      </div>
   );
};

export default Slider;
