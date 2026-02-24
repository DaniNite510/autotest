import React, { useState } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminCars from './pages/AdminCars';
import AddCar from './pages/AddCar';
import EditCar from './pages/EditCar';
import CarDetails from './pages/CarDetails';

function App() {
  // --- ÁLLAPOTOK (STATE) ---
  const [currentPage, setCurrentPage] = useState('home'); 
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Kiválasztott autók a részletekhez és a szerkesztéshez
  const [selectedCar, setSelectedCar] = useState(null); 
  const [currentEditingCar, setCurrentEditingCar] = useState(null);

  // Központi autó adatbázis
  const [cars, setCars] = useState([
    { 
      id: 1, 
      make: "Ford Transit", 
      status: "Új autók", 
      year: 2021, 
      price: 10000000, 
      km: "2500 Km", 
      fuel: "Dízel", 
      gearbox: "Manuális", 
      description: "Prémium minőségű választás az Ön igényeire szabva. Kiváló állapotú munkagép.",
      img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2, 
      make: "BMW M4", 
      status: "Új autók", 
      year: 2022, 
      price: 25000000, 
      km: "1200 Km", 
      fuel: "Benzin", 
      gearbox: "Automata", 
      description: "Brutális teljesítmény és elegancia. M-Sport felszereltség.",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 3, 
      make: "Audi A6", 
      status: "Használt autók", 
      year: 2018, 
      price: 12000000, 
      km: "85000 Km", 
      fuel: "Dízel", 
      gearbox: "Automata", 
      description: "Business Class kényelem hosszú utakra is.",
      img: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 4, 
      make: "Opel Corsa C", 
      status: "Használt autók", 
      year: 2004, 
      price: 650000, 
      km: "185000 Km", 
      fuel: "Benzin", 
      gearbox: "Manuális", 
      description: "Megbízható városi kisautó, friss műszakival.",
      img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80" 
    }
  ]);

  const [selectedFilter, setSelectedFilter] = useState("Összes autó");
  const [filterOpen, setFilterOpen] = useState(false);

  // --- LOGIKA ---
  
  const filteredCars = cars.filter(car => {
    if (selectedFilter === "Összes autó") return true;
    return car.status === selectedFilter;
  });

  const deleteCar = (id) => {
    if (window.confirm("Biztosan törölni szeretnéd ezt az autót?")) {
      setCars(cars.filter(car => car.id !== id));
    }
  };

  // Navigációs gombok stílusa
  const getNavStyle = (page) => ({
    border: 'none',
    backgroundColor: currentPage === page ? '#1f2937' : 'transparent',
    color: currentPage === page ? 'white' : '#6b7280',
    padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold'
  });

  // Footer link stílusa
  const footerLinkStyle = {
    color: '#6c757d',
    textDecoration: 'none',
    padding: '0 10px',
    cursor: 'pointer',
    background: 'none',
    border: 'none'
  };

  return (
    /* A flexbox segít, hogy a footer az oldal alján maradjon */
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F3F4F6', fontFamily: 'sans-serif' }}>
      
      {/* NAVBAR */}
      <nav style={{ 
        backgroundColor: 'white', padding: '15px 40px', display: 'flex', 
        justifyContent: 'space-between', alignItems: 'center', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 1000 
      }}>
        <div onClick={() => setCurrentPage('home')} style={{ backgroundColor: 'black', color: 'white', padding: '10px 20px', borderRadius: '12px', fontWeight: '900', cursor: 'pointer' }}>AUTOBOLT</div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setCurrentPage('home')} style={getNavStyle('home')}>Főoldal</button>
          {isAdmin && <button onClick={() => setCurrentPage('admin')} style={{...getNavStyle('admin'), color: '#E31E24'}}>Autók kezelése</button>}
          <button onClick={() => setCurrentPage('contact')} style={getNavStyle('contact')}>Kapcsolat</button>
          <button onClick={() => setCurrentPage('about')} style={getNavStyle('about')}>Rólunk</button>
          
          {!isAdmin ? (
            <button onClick={() => setIsLoginOpen(true)} style={{ backgroundColor: '#E31E24', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Bejelentkezés</button>
          ) : (
            <button onClick={() => {setIsAdmin(false); setCurrentPage('home');}} style={{ backgroundColor: '#111', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Kijelentkezés</button>
          )}
        </div>
      </nav>

      {/* TARTALOM KEZELÉSE - flex: 1 miatt kitolja a footert az aljára */}
      <main style={{ flex: 1, filter: isLoginOpen ? 'blur(5px)' : 'none', transition: '0.3s' }}>
        
        {currentPage === 'home' && (
          <Home 
            filteredCars={filteredCars} 
            selectedFilter={selectedFilter} 
            setSelectedFilter={setSelectedFilter} 
            filterOpen={filterOpen} 
            setFilterOpen={setFilterOpen}
            onDetailsClick={(car) => { setSelectedCar(car); setCurrentPage('details'); }}
          />
        )}

        {currentPage === 'details' && (
          <CarDetails car={selectedCar} onBack={() => setCurrentPage('home')} />
        )}

        {currentPage === 'admin' && isAdmin && (
          <AdminCars 
            cars={cars} 
            deleteCar={deleteCar} 
            onAddClick={() => setCurrentPage('add-car')}
            onEditClick={(car) => { setCurrentEditingCar(car); setCurrentPage('edit-car'); }}
          />
        )}

        {currentPage === 'add-car' && isAdmin && (
          <AddCar 
            onSave={(newCar) => {
              setCars([...cars, { ...newCar, id: Date.now() }]);
              setCurrentPage('admin');
            }}
            onCancel={() => setCurrentPage('admin')}
          />
        )}

        {currentPage === 'edit-car' && isAdmin && (
          <EditCar 
            car={currentEditingCar}
            onSave={(updatedCar) => {
              setCars(cars.map(c => c.id === updatedCar.id ? updatedCar : c));
            }}
            onCancel={() => setCurrentPage('admin')} 
          />
        )}

        {currentPage === 'contact' && <Contact />}
        {currentPage === 'about' && <About />}
      </main>

      {/* BOOTSTRAP FOOTER IMPLEMENTÁCIÓ */}
      <footer style={{ backgroundColor: '#fff', borderTop: '1px solid #dee2e6', padding: '40px 0', marginTop: '40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <ul style={{ listStyle: 'none', display: 'flex', justifyContent: 'center', padding: 0, marginBottom: '20px' }}>
            <li><button onClick={() => setCurrentPage('home')} style={footerLinkStyle}>Home</button></li>
            <li><button style={footerLinkStyle}>Features</button></li>
            <li><button style={footerLinkStyle}>Pricing</button></li>
            <li><button style={footerLinkStyle}>FAQs</button></li>
            <li><button onClick={() => setCurrentPage('about')} style={footerLinkStyle}>About</button></li>
          </ul>
          <div style={{ borderBottom: '1px solid #eee', marginBottom: '20px', width: '80%', margin: '0 auto 20px auto' }}></div>
          <p style={{ color: '#6c757d', fontSize: '14px' }}>© 2025 Company, Inc</p>
        </div>
      </footer>

      {/* LOGIN MODAL */}
      {isLoginOpen && <Login setIsLoginOpen={setIsLoginOpen} setIsAdmin={setIsAdmin} />}
    </div>
  );
}

export default App;