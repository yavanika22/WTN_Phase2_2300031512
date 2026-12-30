import { useRef } from "react";

function RefDemo() {
  const inputRef = useRef(null);
  const titleRef = useRef(null);

  return (
    <div>
      <h2 ref={titleRef}>Refs</h2>
      <input ref={inputRef} placeholder="Type here" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => alert(inputRef.current.value)}>Read value</button>
      <button onClick={() => (titleRef.current.style.color = "red")}>Change colour</button>
    </div>
  );
}

export default RefDemo;