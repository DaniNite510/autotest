import React, { useState } from 'react';

const AddCar = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    make: '', price: '', year: '', km: '', status: 'Új autók', img: '', description: '', fuel: 'Benzin', gearbox: 'Manuális'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: (name === 'price' || name === 'year') ? Number(value) : value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, img: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const inputStyle = { width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', marginBottom: '15px' };
  const labelStyle = { display: 'block', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', marginBottom: '8px', color: '#6b7280' };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '40px', backgroundColor: 'white', borderRadius: '30px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
      <h2 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '30px' }}>Új autó hozzáadása</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
        <label style={labelStyle}>Autó megnevezése</label>
        <input name="make" onChange={handleChange} style={inputStyle} placeholder="Pl: Opel Corsa C" required />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={labelStyle}>Ár (Ft)</label>
            <input name="price" type="number" onChange={handleChange} style={inputStyle} required />
          </div>
          <div>
            <label style={labelStyle}>Évjárat</label>
            <input name="year" type="number" onChange={handleChange} style={inputStyle} required />
          </div>
        </div>

        <label style={labelStyle}>Kép feltöltése</label>
        <input type="file" accept="image/*" onChange={handleFileChange} style={{ marginBottom: '20px' }} />

        <label style={labelStyle}>Leírás</label>
        <textarea name="description" onChange={handleChange} style={{ ...inputStyle, height: '100px' }} placeholder="Felszereltség, állapot..." />

        <div style={{ display: 'flex', gap: '15px' }}>
          <button type="submit" style={{ flex: 2, backgroundColor: '#E31E24', color: 'white', padding: '15px', borderRadius: '12px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Mentés</button>
          <button type="button" onClick={onCancel} style={{ flex: 1, backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '12px', border: 'none', fontWeight: 'bold' }}>Mégse</button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;