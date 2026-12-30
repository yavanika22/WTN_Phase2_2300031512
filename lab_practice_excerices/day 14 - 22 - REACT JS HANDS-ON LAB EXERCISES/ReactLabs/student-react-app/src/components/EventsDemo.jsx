import { useState } from "react";

function EventsDemo() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted: ${name}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Events</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <button type="button" onClick={() => setName("")}>Clear</button>
      <button type="submit">Submit</button>
    </form>
  );
}

export default EventsDemo;