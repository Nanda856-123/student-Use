import React, { useState } from "react";
import "./App.css";

export default function StudentForm() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};
    if (!form.name) err.name = "Name is required";
    if (!form.email) err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = "Invalid email format";
    if (!form.age) err.age = "Age is required";
    else if (isNaN(form.age) || form.age <= 5) err.age = "Age must be greater than 5";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length === 0) {
      setSuccess(" Student added successfully!");
      setError({});
      setForm({ name: "", email: "", age: "" });
    } else {
      setError(errors);
      setSuccess("");
    }
  };

  return (
    <div className="App">
      <h1>Student Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>
        {error.name && <p className="error">{error.name}</p>}

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>
        {error.email && <p className="error">{error.email}</p>}

        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            id="age"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter age"
          />
        </div>
        {error.age && <p className="error">{error.age}</p>}

        <button type="submit">Add Student</button>
        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
}


