import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import StudentReport from "./components/StudentReport";

describe("StudentReport Component", function () {
  const passStudent = {
    name: "John Doe",
    rollNumber: 101,
    marks: 75,
  };

  const failStudent = {
    name: "Jane Smith",
    rollNumber: 102,
    marks: 45,
  };

  it("renders student name correctly", function () {
    render(<StudentReport studentData={passStudent} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("renders roll number correctly", function () {
    render(<StudentReport studentData={passStudent} />);
    expect(screen.getByText("Roll Number: 101")).toBeInTheDocument();
  });

  it("renders marks correctly", function () {
    render(<StudentReport studentData={passStudent} />);
    expect(screen.getByText("Marks: 75")).toBeInTheDocument();
  });

  it("renders grade as Pass when marks >= 50", function () {
    render(<StudentReport studentData={passStudent} />);
    expect(screen.getByText("Grade: Pass")).toBeInTheDocument();
  });

  it("renders grade as Fail when marks < 50", function () {
    render(<StudentReport studentData={failStudent} />);
    expect(screen.getByText("Grade: Fail")).toBeInTheDocument();
  });
});

describe("App Component", function () {
  beforeEach(function () {
    render(<App />);
  });

  it("renders App header correctly", function () {
    expect(screen.getByText("Student Report")).toBeInTheDocument();
  });

  it("renders StudentReport inside App", function () {
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });
});
