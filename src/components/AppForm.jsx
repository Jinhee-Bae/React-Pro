import React from 'react';

export default function AppForm() {
  const [form, setForm] = React.useState({ name: '', email: '' });

  const handleSubmit = (event) => {
    console.log(form);
    event.preventDefault();
  };

  const handleChange = (event) => {
    const {name, value} = event.target;
    setForm({
      ...form,
      [name]: value,
    });
  }
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">이름</label>
      <input
        type="text"
        name="name"
        id='name'
        value={form.name}
        onChange={handleChange}
      />
      <label htmlFor="email">이메일</label>
      <input
        type="email"
        name="email"
        id='email'
        value={form.email}
        onChange={handleChange}
      />
      <button type="submit">제출</button>
    </form>
  );
}
