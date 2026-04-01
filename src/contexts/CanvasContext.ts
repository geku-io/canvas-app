import { createContext, useContext } from "react";
import type { SetStateType } from "../types/main.types";

export type CanvasMode = "draw" | "erase";

export interface ICanvasCtxValue {
   color: string;
   setColor: SetStateType<string>;
   mode: CanvasMode;
   setMode: SetStateType<CanvasMode>;
   size: number;
   setSize: SetStateType<number>;
}

export const CanvasContext = createContext<ICanvasCtxValue | null>(null);

export const useGetCanvasCtx = () => {
   const canvasContext = useContext(CanvasContext);
   return canvasContext;
};
