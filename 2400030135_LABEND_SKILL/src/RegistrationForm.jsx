import React from 'react';
import useForm from './useForm';

const RegistrationForm = () => {
  const { values, handleChange, handleSubmit } = useForm({
    name: '',
    email: '',
    password: '',
  });

  const handleRegistration = (formData) => {
    alert(`Registering user: ${formData.name} with email: ${formData.email}`);
  };

  return (
    <form onSubmit={handleSubmit(handleRegistration)}>
      <h2>Student Registration</h2>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Register</button>
    </form>
  );
};

export default RegistrationForm;
