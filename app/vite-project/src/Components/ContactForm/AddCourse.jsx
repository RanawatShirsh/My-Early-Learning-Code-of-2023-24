import { useState } from "react";
import styles from "./AddCourse.module.css";
import Button from "../Button/Button";

const AddCourse = () => {
  const [course, setCourse] = useState("");
  const [fee, setFee] = useState("");
  const [message, setMessage] = useState("");
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!course || !fee) {
      setMessage("Please fill all fields.");
      return;
    }
    console.log("Sending Data:", JSON.stringify({ course, fee: parseInt(fee) }));
    try {           // fetch request backend ko data send karegi bilkul waise hi jaise AJAX request karti hai
      const response = await fetch("http://localhost:5000/addcourse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course, fee: parseInt(fee) }) 
      });

      const data = await response.json();
      setMessage(data.msg);

      // Reset form
      setCourse("");
      setFee("");
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error adding course.");
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.Contact_form}>
        <h1>Add Course</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.form_control}>
            <label htmlFor="course">Course Name</label>
            <input type="text" name="course" value={course} onChange={(e) => setCourse(e.target.value)} />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="fee">Fee</label>
            <input type="number" name="fee" value={fee} onChange={(e) => setFee(e.target.value)} />
          </div>

          <div className={styles.submit}>
            <Button type="submit" text="SUBMIT" fontSize="24px" />
          </div>
        </form>

        {message && <p>{message}</p>}
      </div>
      <div className={styles.contactImage}>
        <img src="/Images/contact.svg" alt="Contact Image" style={{ width: "600px" }} />
      </div>
    </section>
  );
};

export default AddCourse;
