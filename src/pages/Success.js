import { useState, useEffect } from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Confetti from "react-confetti";

function Success() {
  const navigate = useNavigate();
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);

    const timer = setTimeout(() => setShowConfetti(false), 5000);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a4c93, #385a7e)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {showConfetti && (
        <Confetti width={windowSize.width} height={windowSize.height} />
      )}

      <CheckCircleIcon
        style={{ fontSize: "6rem", color: "#4caf50", marginBottom: "1rem" }}
      />
      <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>
        ¡Gracias por tu tiempo! 🎉
      </h2>
      <p style={{ fontSize: "1.2rem", maxWidth: "500px", marginBottom: "2rem" }}>
        Has completado exitosamente la{" "}
        <strong>Guía Educativa de Atención en Salud Mental</strong>. 
        Tu compromiso nos ayuda a mejorar la atención.
      </p>

      <Button
        variant="contained"
        color="secondary"
        style={{
          background: "#fff",
          color: "#385a7e",
          fontWeight: "bold",
          padding: "12px 30px",
          borderRadius: "12px",
          fontSize: "1rem",
        }}
        onClick={() => navigate("/")}
      >
        Volver al inicio
      </Button>
    </div>
  );
}

export default Success;
