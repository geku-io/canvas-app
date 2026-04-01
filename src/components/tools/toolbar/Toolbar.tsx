import Button from "../../common/button/Button";
import { Brush, Eraser } from "lucide-react";
import { useGetCanvasCtx } from "../../../contexts/CanvasContext";
import styles from "./Toolbar.module.css";
import ColorPicker from "../color-picker/ColorPicker";
import Slider from "../../common/slider/Slider";

const Toolbar = () => {
   const canvasParams = useGetCanvasCtx();
   return (
      <div className={styles["toolbar-wrapper"]}>
         <div className={styles["toolbar-buttons"]}>
            <Button
               clickHandler={() => canvasParams?.setMode("draw")}
               isActive={canvasParams?.mode === "draw"}
            >
               <Brush />
            </Button>
            <Button
               clickHandler={() => canvasParams?.setMode("erase")}
               isActive={canvasParams?.mode === "erase"}
            >
               <Eraser />
            </Button>
         </div>
         <ColorPicker />
         <Slider />
      </div>
   );
};

export default Toolbar;
