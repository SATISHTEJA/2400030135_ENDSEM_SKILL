import React from 'react';
import useForm from './useForm';

const LoginForm = () => {
  const { values, handleChange, handleSubmit } = useForm({
    username: '',
    password: '',
  });

  const handleLogin = (formData) => {
    alert(`Logging in user: ${formData.username}`);
  };

  return (
    <form onSubmit={handleSubmit(handleLogin)}>
      <h2>Student Login</h2>
      <div>
        <label>Username:</label>
        <input
          type="text"
          name="username"
          value={values.username}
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
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
