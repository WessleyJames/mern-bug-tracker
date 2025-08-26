import React, { useState } from 'react';

const BugForm = ({ onSubmit }) => {
  const [form, setForm] = useState({ title: '', description: '' });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: '', description: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Bug title" required />
      <input name="description" value={form.description} onChange={handleChange} placeholder="Bug description" required />
      <button type="submit">Report Bug</button>
    </form>
  );
};

export default BugForm;
