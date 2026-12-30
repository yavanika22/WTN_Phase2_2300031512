import { useState } from "react";
import FormField from "./FormField";

const empty = { name: "", roll: "", email: "", department: "", gender: "" };

function RegistrationForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    for (const key in form) if (!form[key].trim()) err[key] = "Required";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";
    if (form.roll && !/^\d{3,10}$/.test(form.roll)) err.roll = "Use 3 to 10 digits";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSubmitted(form);
      setForm(empty);
    } else {
      setSubmitted(null);
    }
  };

  return (
    <div>
      <h2>Student Registration</h2>
      <form onSubmit={submit} noValidate>
        <FormField label="Student Name" name="name" value={form.name} onChange={change} error={errors.name} />
        <FormField label="Roll Number" name="roll" value={form.roll} onChange={change} error={errors.roll} />
        <FormField label="Email" name="email" value={form.email} onChange={change} error={errors.email} />
        <FormField label="Department" name="department" value={form.department} onChange={change} error={errors.department} />
        <div>
          Gender:
          {["Male", "Female", "Other"].map((g) => (
            <label key={g}>
              <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={change} /> {g}
            </label>
          ))}
          <span style={{ color: "red" }}> {errors.gender}</span>
        </div>
        <button type="submit">Register</button>
      </form>

      {submitted && (
        <p>
          Registered: {submitted.name}, {submitted.roll}, {submitted.email},{" "}
          {submitted.department}, {submitted.gender}
        </p>
      )}
    </div>
  );
}

export default RegistrationForm;