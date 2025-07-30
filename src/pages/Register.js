// src/pages/Register.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ruta from '../assets/ruta.png';
import "../styles/Register.css";

function Register() {
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState('');
  const navigate = useNavigate();

 const handleSubmit = (e) => {
  e.preventDefault();
  const mockUserId = Date.now();

  localStorage.setItem('userId', mockUserId);
  localStorage.setItem('nombre', nombre);

  navigate('/guide');
};


  return (
    <>
      <Header />
      <div
        className="register-hero d-flex align-items-center justify-content-center"
        style={{ backgroundImage: `url(${ruta})` }}
      >
        <div className="overlay"></div>

        <div className="register-content text-center text-white">
          <h1 className="display-4 fw-bold mb-4">Salud Mental</h1>
          <h2 className="mb-5">Ruta de Atención</h2>

          <form onSubmit={handleSubmit} className="glass-form p-4 rounded">
            <div className="mb-3 text-start">
              <label className="form-label text-white">Nombre completo</label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>
            <div className="mb-4 text-start">
              <label className="form-label text-white">Cédula</label>
              <input
                type="text"
                className="form-control"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Comenzar Guía
            </button>
          </form>
        </div>
      </div>

      <div className="marquee-container">
        <p>David Mesa • Maria Isabel Escobar • Julian Vargas • Innovación e Investigación 2025</p>
      </div>
    </>
  );
}

export default Register;
