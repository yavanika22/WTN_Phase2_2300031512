function FormField({ label, error, ...props }) {
    return (
      <div>
        <label>{label}: <input {...props} /></label>
        {error && <span style={{ color: "red" }}> {error}</span>}
      </div>
    );
  }
  
  export default FormField;