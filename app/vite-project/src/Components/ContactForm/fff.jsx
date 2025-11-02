import React, { useState } from "react";

const StudentForm = () => {
    const [formData, setFormData] = useState({
        name:"",
        course:"",
        fee:"",
        message:""
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.name});
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!formData.name || !formData.course || !formData.fee) {
            
        }
    }

    return (
        <div className="form-container">
            <div className="banner">
                <img src="/images/banner.svg" alt="Banner" />
                <h1>Student Enrollment Form</h1>
                <p>Register a student for your course below</p>
            </div>

            <form className="student-form" onSubmit={handleSubmit} action="">

                <label>
                    Student Name:
                    <input 
                    type="text"
                    name="name"
                    placeholder="Enter Full Name"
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
                    placeholder="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    />
                </label>

                <label>
                    Fee:
                    <input 
                    type="text"
                    name="fee"
                    placeholder="Course Fee"
                    value={formData.fee}
                    onChange={handleChange}
                    required
                    />
                </label>

                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}

export default StudentForm;