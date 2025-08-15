// src/pages/Register.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import ruta from "../assets/ruta.png";
import "../styles/Register.css";

function Register() {
  const [nombre, setNombre] = useState("");
  const [cedula, setCedula] = useState("");
  const [nombreFamiliar, setNombreFamiliar] = useState("");
  const [telefono1, setTelefono1] = useState("");
  const [telefono2, setTelefono2] = useState("");
  const [correo, setCorreo] = useState("");
  const [funcionario, setFuncionario] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulario enviado");
    const mockUserId = Date.now();

    localStorage.setItem("userId", mockUserId);
    localStorage.setItem("nombre", nombre);
    localStorage.setItem("cedula", cedula);
    localStorage.setItem("nombreFamiliar", nombreFamiliar);
    localStorage.setItem('funcionario', funcionario);
    localStorage.setItem("telefono1", telefono1);
    localStorage.setItem("telefono2", telefono2);
    localStorage.setItem("correo", correo);

    navigate("/guide");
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
              <label className="form-label text-white">
                Nombre completo del paciente
              </label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">
                Identificación del paciente
              </label>
              <input
                type="text"
                className="form-control"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">
                Nombre del familiar
              </label>
              <input
                type="text"
                className="form-control"
                value={nombreFamiliar}
                onChange={(e) => setNombreFamiliar(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">
                Funcionario que brinda educación
              </label>
              <input
                type="text"
                className="form-control"
                value={funcionario}
                onChange={(e) => setFuncionario(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">Teléfono 1</label>
              <input
                type="tel"
                className="form-control"
                value={telefono1}
                onChange={(e) => setTelefono1(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">Teléfono 2</label>
              <input
                type="tel"
                className="form-control"
                value={telefono2}
                onChange={(e) => setTelefono2(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 text-start">
              <label className="form-label text-white">
                Correo electrónico
              </label>
              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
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
        <p>
          David Mesa • Maria Isabel Escobar • Julian Vargas • Innovación e
          Investigación 2025
        </p>
      </div>
    </>
  );
}

export default Register;
