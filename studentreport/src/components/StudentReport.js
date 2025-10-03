import React from "react";

const StudentReport = ({ studentData }) => {
  const grade = studentData.marks >= 50 ? "Pass" : "Fail";

  return (
    <div>
      <h2>{studentData.name}</h2>
      <p>Roll Number: {studentData.rollNumber}</p>
      <p>Marks: {studentData.marks}</p>
      <p>Grade: {grade}</p>
    </div>
  );
};

export default StudentReport;
