import { useState } from "react";
import "./App.css";
import Canvas from "./components/canvas/Canvas";
import Toolbar from "./components/tools/toolbar/Toolbar";
import { CanvasProvider } from "./providers/CanvasProvider";
import type { CanvasMode } from "./contexts/CanvasContext";

function App() {
   const [color, setColor] = useState("#000");
   const [mode, setMode] = useState<CanvasMode>("draw");
   const [size, setSize] = useState(4);
   return (
      <div className="wrapper">
         <CanvasProvider
            value={{ color, setColor, mode, setMode, size, setSize }}
         >
            <Toolbar />
            <Canvas />
         </CanvasProvider>
      </div>
   );
}

export default App;
