import { useState } from "react";

const FormData = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    place: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const jsonData = JSON.stringify(formData);
    console.log("Submitted JSON:", jsonData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <select name="name" value={formData.name} onChange={handleChange}>
        <option value="">Select Name</option>
        <option value="John">John</option>
        <option value="Mariya">Mariya</option>
        <option value="Alice">Alice</option>
      </select>

      <select name="age" value={formData.age} onChange={handleChange}>
        <option value="">Select Age</option>
        <option value="18">18</option>
        <option value="21">21</option>
        <option value="25">25</option>
        <option value="30">30</option>
      </select>

      <select name="place" value={formData.place} onChange={handleChange}>
        <option value="">Select Place</option>
        <option value="Kochi">Kochi</option>
        <option value="Trivandrum">Trivandrum</option>
        <option value="Calicut">Calicut</option>
      </select>

      <button type="submit">Submit</button>

      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </form>
  );
};

export default FormData;
