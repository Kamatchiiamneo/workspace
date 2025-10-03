import React from "react";
import StudentReport from "./components/StudentReport";

function App() {
  const studentData = {
    name: "John Doe",
    rollNumber: 101,
    marks: 75,
  };

  return (
    <div>
      <h1>Student Report</h1>
      <StudentReport studentData={studentData} />
    </div>
  );
}

export default App;
