import React from "react";
import { useGetCanvasCtx } from "../../../contexts/CanvasContext";

const ColorPicker = () => {
   const canvasParams = useGetCanvasCtx();
   const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!canvasParams) return;
      canvasParams.setColor(e.target.value);
   };
   return (
      <input
         value={canvasParams?.color}
         type="color"
         color-space="srgb"
         onChange={changeHandler}
      />
   );
};

export default ColorPicker;
