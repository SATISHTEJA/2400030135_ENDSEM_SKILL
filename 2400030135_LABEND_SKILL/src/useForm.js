import { useState } from 'react';

// Custom hook for form handling
const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
    console.log(`Input changed: ${name} - ${value}`);
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    console.log('Form submitted with values:', values);
    callback(values);
  };

  return {
    values,
    handleChange,
    handleSubmit,
  };
};

export default useForm;
