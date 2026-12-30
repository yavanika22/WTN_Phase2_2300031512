import { useState } from "react";

function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      style={{ border: "1px dashed gray", height: "100px" }}
    >
      {render(pos)}
    </div>
  );
}

export default MouseTracker;