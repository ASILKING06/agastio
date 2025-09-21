import React, { useState } from 'react';

const Register = () => {
  const [form, setForm] = useState({ username: '', phone: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="username" placeholder="Username" onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white" />
        <input name="phone" placeholder="Phone" onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 rounded bg-gray-700 text-white" />
        <button type="submit" className="bg-silver text-black px-4 py-2 rounded">Register</button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
  );
};

export default Register;
