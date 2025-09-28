import { useState } from 'react';

export async function submitForm(form) {
  const res = await fetch('http://localhost:5268/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  });

  return res;
}

export default function RosterForm({ onSuccess }) {
  const defaultFormState = {
    playerid: 'A',
    jersey: '12',
    fname: 'A',
    sname: 'A',
    position: 'RW',
    birthday: '2000-12-12',
    weight: '100',
    height: '190',
    birthcity: 'Minsk',
    birthstate: 'BY'
  };
  const [form, setForm] = useState(defaultFormState);
  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res = await submitForm(form);
      
      if (!res.ok) {
        const error = await res.json();
        alert(`Error: ${error.detail}`);
        return;
      }
      
      alert('Player added successfully!');
      onSuccess();
      setForm(defaultFormState);
    } catch (err) {
      alert(`Network error: ${err.message}`);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
    {Object.keys(form).map((key) => (
      <div key={key}>
      <label>{key}</label>
      <input name={key} value={form[key]} onChange={handleChange} required />
      </div>
    ))}
    <button type="submit">Add Player</button>
    </form>
  );
}
