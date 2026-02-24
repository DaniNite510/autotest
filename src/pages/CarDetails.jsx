import React from 'react';

const CarDetails = ({ car, onBack }) => {
  if (!car) return null;

  const labelStyle = { color: '#6b7280', fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold' };
  const valueStyle = { fontSize: '18px', fontWeight: 'bold', color: '#000' };

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <button 
        onClick={onBack} 
        style={{ marginBottom: '20px', cursor: 'pointer', border: 'none', background: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}
      >
        ← Vissza a kínálathoz
      </button>

      <div style={{ display: 'flex', gap: '40px', backgroundColor: 'white', padding: '40px', borderRadius: '30px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
        
        {/* BAL OLDAL: NAGY KÉP */}
        <div style={{ flex: 1.5 }}>
          <img 
            src={car.img} 
            alt={car.make} 
            style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '20px' }} 
          />
        </div>

        {/* JOBB OLDAL: INFÓK */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ backgroundColor: '#f3f4f6', display: 'inline-block', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', marginBottom: '15px' }}>
              {car.status}
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: '900', margin: '0 0 10px 0' }}>{car.make}</h1>
            <div style={{ fontSize: '28px', color: '#E31E24', fontWeight: '900', marginBottom: '30px' }}>
              {car.price.toLocaleString()} Ft
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
              <div>
                <div style={labelStyle}>Évjárat</div>
                <div style={valueStyle}>{car.year}</div>
              </div>
              <div>
                <div style={labelStyle}>Kilométer</div>
                <div style={valueStyle}>{car.km}</div>
              </div>
              <div>
                <div style={labelStyle}>Üzemanyag</div>
                <div style={valueStyle}>{car.fuel || 'Benzin'}</div>
              </div>
              <div>
                <div style={labelStyle}>Váltó</div>
                <div style={valueStyle}>{car.gearbox || 'Automata'}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #eee', paddingTop: '20px' }}>
              <div style={labelStyle}>Leírás</div>
              <p style={{ lineHeight: '1.6', color: '#4b5563', marginTop: '10px' }}>
                {car.description || "Ehhez az autóhoz még nem tartozik részletes leírás."}
              </p>
            </div>
          </div>

          <button style={{ 
            width: '100%', backgroundColor: '#000', color: 'white', padding: '20px', 
            borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '16px', 
            cursor: 'pointer', marginTop: '30px' 
          }}>
            Érdeklődöm az autó iránt
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;