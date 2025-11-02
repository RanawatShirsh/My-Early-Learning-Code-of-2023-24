import React, { useState } from "react";
import "./AddStudentsData.module.css"; // CSS file

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    fee: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted:\n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="form-container">
      <div className="banner">
        <img src=".." alt="Banner" />
        <h1>Student Enrollment Form</h1>
        <p>Register a student for your course below</p>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          Student Name:
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Course:
          <input
            type="text"
            name="course"
            placeholder="e.g. Web Development"
            value={formData.course}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Fee:
          <input
            type="number"
            name="fee"
            placeholder="Enter fee amount"
            value={formData.fee}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default StudentForm;
