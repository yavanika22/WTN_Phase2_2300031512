function StudentCard({ id, name, department, marks }) {
    return (
      <div style={{ border: "1px solid gray", margin: "8px", padding: "8px" }}>
        <h3>{name}</h3>
        <p>ID: {id} | {department} | Marks: {marks}</p>
      </div>
    );
  }
  
  export default StudentCard;