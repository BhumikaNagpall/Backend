
import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", age: 22, course: "Java" },
    { id: 2, name: "Priya", age: 21, course: "React" }
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setCourse("Java");
  }

  return (
    <div className="container">

      <h1>Student Management System</h1>
      <p>Illustrative working example of the expected functionality.</p>
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
        </select>

        <button type="submit">Add Student</button>

      </form>

      <h2>Student List ({students.length})</h2>

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))}
      </div>

    </div>
  );
}

export default App;
