import { useRef } from "react";

function UncontrolledForm() {
  const nameRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    alert(`Name: ${nameRef.current.value}`);
  };

  return (
    <form onSubmit={submit}>
      <h2>Uncontrolled Form</h2>
      <input ref={nameRef} placeholder="Name" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledForm;