import { useLayoutEffect, useRef, useState } from "react";
import styles from "./Canvas.module.css";
import { useGetCanvasCtx } from "../../contexts/CanvasContext";

const Canvas = () => {
   const canvasParams = useGetCanvasCtx();
   const canvasRef = useRef<HTMLCanvasElement>(null);
   const [isEditing, setIsEditing] = useState(false);

   const getCanvasCtx = () => {
      if (canvasRef.current) {
         const canvasCtx = canvasRef.current.getContext("2d");
         return canvasCtx;
      }
      return null;
   };

   const getCoords = (
      e:
         | React.MouseEvent<HTMLCanvasElement, MouseEvent>
         | React.TouchEvent<HTMLCanvasElement>,
   ) => {
      const canvasEl = canvasRef.current;
      const canvasCtx = getCanvasCtx();
      if (canvasCtx && canvasEl) {
         const canvasRect = canvasEl.getBoundingClientRect();
         const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
         const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
         return {
            x: clientX - canvasRect.left,
            y: clientY - canvasRect.top,
         };
      }
   };

   const handleStartDrawing = (
      e:
         | React.MouseEvent<HTMLCanvasElement, MouseEvent>
         | React.TouchEvent<HTMLCanvasElement>,
   ) => {
      const canvasCtx = getCanvasCtx();
      if (!canvasCtx) return;

      setIsEditing(true);

      const startCoords = getCoords(e);
      if (canvasParams) {
         canvasCtx.lineWidth = canvasParams.size;
         canvasCtx.lineCap = "round";
         canvasCtx.lineJoin = "round";
         if (canvasParams.mode === "draw") {
            canvasCtx.strokeStyle = canvasParams.color;
         } else {
            canvasCtx.strokeStyle = "#fff";
         }
      }
      if (startCoords) {
         canvasCtx.beginPath();
         canvasCtx.moveTo(startCoords.x, startCoords.y);
      }
   };

   const handleDraw = (
      e:
         | React.MouseEvent<HTMLCanvasElement, MouseEvent>
         | React.TouchEvent<HTMLCanvasElement>,
   ) => {
      if (!isEditing) return;

      const canvasCtx = getCanvasCtx();

      const coords = getCoords(e);

      if (!canvasCtx || !coords) return;

      canvasCtx.lineTo(coords.x, coords.y);
      canvasCtx.stroke();
   };

   const handleStopDrawing = () => {
      setIsEditing(false);
   };

   useLayoutEffect(() => {
      const canvasEl = canvasRef.current;
      if (!canvasEl) return;

      const resizeCanvas = () => {
         canvasEl.width = Math.min(1440, document.documentElement.clientWidth);
         canvasEl.height = 700;
      };

      resizeCanvas();

      window.addEventListener("resize", resizeCanvas);

      return () => {
         window.removeEventListener("resize", resizeCanvas);
      };
   }, []);

   return (
      <canvas
         ref={canvasRef}
         className={styles.canvas}
         onMouseDown={handleStartDrawing}
         onMouseUp={handleStopDrawing}
         onMouseMove={handleDraw}
         onMouseLeave={handleStopDrawing}
         onTouchStart={handleStartDrawing}
         onTouchEnd={handleStopDrawing}
         onTouchMove={handleDraw}
      ></canvas>
   );
};

export default Canvas;
