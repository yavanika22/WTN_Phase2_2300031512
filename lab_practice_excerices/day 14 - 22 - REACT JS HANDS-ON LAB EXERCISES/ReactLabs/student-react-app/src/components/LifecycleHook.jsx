import { useEffect, useState } from "react";

function LifecycleHook() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Hook: mounted");
    return () => console.log("Hook: unmounted");
  }, []);

  useEffect(() => {
    if (count > 0) console.log("Hook: updated");
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Hook count: {count}</button>;
}

export default LifecycleHook;