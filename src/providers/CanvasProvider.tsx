import React from "react";
import { CanvasContext, type ICanvasCtxValue } from "../contexts/CanvasContext";

interface ICanvasProviderProps {
   children: React.ReactNode;
   value: ICanvasCtxValue;
}

export const CanvasProvider = ({ children, value }: ICanvasProviderProps) => {
   return (
      <CanvasContext.Provider value={value}>{children}</CanvasContext.Provider>
   );
};
