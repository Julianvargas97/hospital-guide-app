import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Paper,
  Fade,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton
} from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "../styles/custom.css";
import florFondo from "../assets/flor1.png";

const steps = [
  {
    title:
      "A SALUD MENTAL INGRESAN LOS USUARIOS CON TRASTORNOS MENTALES, CONSUMO DE SUSTANCIAS Y/O EPILEPSIA EN FASE AGUDA DE SU ENFERMEDAD. SIGA LAS SIGUIENTES RECOMENDACIONES DURANTE LA HOSPITALIZACIÓN:",
    details: [
      {
        type: "check",
        text: "El usuario ingresa por el servicio de urgencias y es valorado por psiquiatría, quien define la conducta de hospitalización.",
      },
      {
        type: "check",
        text: "Su familiar permanecerá durante la hospitalización en salud mental con un pijama azul que es suministrado por el hospital.",
      },
      {
        type: "check",
        text: "No se permite el ingreso de objetos tipo cascos, bolsos, almohadas, etc. Si el usuario trae algún objeto, este quedará en custodia del servicio y será entregado al egreso.",
      },
      {
        type: "check",
        text: "Al usuario se le suministrará tratamiento integral (médico, farmacológico, psicoterapéutico, etc.) durante la hospitalización.",
      },
      {
        type: "text",
        text: "Si el usuario se encuentra en aislamiento, tenga en cuenta que las visitas pueden ser restringidas por el estado de salud y riesgo de auto-heteroagresión.",
      },
    ],
    img: require("../assets/salud.png"),
  },
  {
    title: "RECUERDE FIRMAR CONSENTIMIENTO INFORMADO.",
    details: [
      {
        type: "text",
        text: "Se respeta el derecho a la libertad religiosa, pero durante la hospitalización no se permite el ingreso de biblias, imágenes religiosas u otros objetos similares, ya que podrían afectar o agudizar el estado del paciente.",
      },
      {
        type: "text",
        text: "El paciente se encontrará hospitalizado en fase aguda de su enfermedad mental. Si durante esta hospitalización requiere manejo en otra unidad de salud mental o centro de rehabilitación, será remitido donde la E.P.S. tenga contratado este servicio.",
      },
      {
        type: "subtitle",
        text: "Para este traslado se solicita un acompañante. Tenga en cuenta:",
      },
      {
        type: "check",
        text: "Debe asistir un acudiente o familiar que lo acompañe.",
      },
      {
        type: "check",
        text: "Llevar ropa de cambio, calzado y utensilios de aseo personal para la institución receptora.",
      },
    ],
    img: require("../assets/mental.png"),
  },
  {
    title: "UTENSILIOS DE ASEO PERSONAL PARA LA HOSPITALIZACIÓN",
    details: [
      { type: "check", text: "Jabón de baño" },
      {
        type: "check",
        text: "Desodorante en sobres, cepillo de dientes y crema dental pequeña",
      },
      { type: "check", text: "Shampoo si el paciente lo requiere en sobres" },
      {
        type: "check",
        text: "Toallas higiénicas y 2 interiores (mujeres) y pañal desechable (quien lo requiera)",
      },
      { type: "check", text: "Elementos en sobres o bolsas" },
      {
        type: "check",
        text: "Chanclas plásticas sin adornos ni hebillas para evitar el riesgo de auto-heteroagresión.",
      },
      {
        type: "text",
        text: "Estos elementos se entregarán al personal de enfermería, quien se encargará de la custodia.",
      },
    ],
    img: require("../assets/sm.png"),
  },
  {
    title: "EDUCACIÓN SOBRE AUTO CUIDADO.",
    details: [
      {
        type: "text",
        text: "Busque que el paciente durante el tratamiento mantenga hábitos de vida saludable como:",
      },
      { type: "check", text: "Comer bien." },
      { type: "check", text: "Realizar ejercicio mínimo 3 veces por semana." },
      { type: "check", text: "Descansar temprano en la noche." },
      { type: "check", text: "Evitar trasnochar en lo posible." },
      { type: "check", text: "No tomar bebidas alcohólicas." },
      { type: "check", text: "No consumir sustancias psicoactivas." },
      {
        type: "check",
        text: "Tener educación sobre el cuidado de su patología.",
      },
      {
        type: "check",
        text: "Los familiares deben custodiar y administrar los medicamentos para garantizar un mejor tratamiento.",
      },
      {
        type: "check",
        text: "Tomar los medicamentos a las horas establecidas y asistir a las citas de control con psiquiatría, psicología, etc.",
      },
      {
        type: "check",
        text: "Asistir a los grupos de autoayuda como Narcóticos Anónimos (N.A.) o Alcohólicos Anónimos (A.A.).",
      },
    ],
    img: require("../assets/azul.png"),
  },
  {
    title: "COMUNICACIÓN Y VISITAS.",
    details: [
      {
        type: "text",
        text: "Las visitas se realizarán en el siguiente horario:",
      },
      { type: "subtitle", text: "Pacientes mujeres en área compartida:" },
      {
        type: "highlight",
        text: "Martes, Jueves, Sábado de 2:00 p.m a 3:00 p.m",
      },
      { type: "subtitle", text: "Pacientes hombres en área compartida:" },
      {
        type: "highlight",
        text: "Miércoles, Viernes, Domingo de 2:00 p.m a 3:00 p.m",
      },
      {
        type: "text",
        text: "Durante la visita se restringe el uso de teléfonos celulares (llamadas, fotos, videos) por respeto a la intimidad de los pacientes.",
      },
      {
        type: "text",
        text: "Está restringido el ingreso de alimentos, bolsos, cascos o sombrillas a las visitas.",
      },
      {
        type: "text",
        text: "El personal de enfermería le entregará educación presencial durante la visita.",
      },
      {
        type: "text",
        text: "El médico hospitalario brinda información telefónica al 602-8234508 Ext. 138 de 11:00 a.m a 1:00 p.m.",
      },
      { type: "subtitle", text: "Especialistas en psiquiatría:" },
      { type: "highlight", text: "Dra. Rocío González: Sábado 9:00 a.m." },
      {
        type: "highlight",
        text: "Dr. Andrés Dulcey: Viernes 7:00 a.m - 8:00 a.m",
      },
      {
        type: "highlight",
        text: "Dr. Mauro Egas: Viernes 9:00 a.m - 10:00 a.m",
      },
      {
        type: "text",
        text: "Si requiere intervención de psicología o trabajo social será contactado por el personal.",
      },
    ],
    img: require("../assets/Colores.png"),
  },
];

function Guide() {
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();
  const currentStep = steps[activeStep];
  const nombre = localStorage.getItem('nombre') || "Usuario";


  // 🔊 Función para narrar el contenido
  const speakText = () => {
    const texto = `${currentStep.title}. ${currentStep.details
      .map((d) => d.text)
      .join(". ")}`;
    const speech = new SpeechSynthesisUtterance(texto);
    speech.lang = "es-ES"; // Español
    window.speechSynthesis.cancel(); 
    window.speechSynthesis.speak(speech);
  };

  const handleNext = () => {
    if (activeStep === steps.length - 1) navigate("/success");
    else setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

 
  return (
  <div
  className="guide-container"
  style={{
    background: `url(${florFondo}) center/cover no-repeat`, 
    minHeight: "100vh", 
    backgroundAttachment: "scroll", 
    filter: "brightness(1.05) contrast(1.1)",
    paddingBottom: "20px" 
  }}
>
      <Typography variant="h4" align="center" gutterBottom>
  ¡Hola {nombre}! Bienvenido a la GUIA EDUCATIVA DE ATENCIÓN      </Typography>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((_, index) => (
          <Step key={index}>
            <StepLabel>{`Paso ${index + 1}`}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Fade in={true} timeout={600}>
        <Paper
  className="guide-step-card"
  sx={{
    background: "rgba(255, 255, 255, 0.95)",  
    padding: "20px",
    borderRadius: "12px",
    border: "3px solid #6a4c93",             
    boxShadow: "0 6px 25px rgba(0,0,0,0.5)",  
    backdropFilter: "blur(6px)"               
  }}
>

          {/* Imagen centrada */}
          <img 
  src={currentStep.img} 
  alt={`Paso ${activeStep + 1}`} 
  style={{ 
    maxWidth: "250px",   
    width: "100%",       
    display: "block",    
    margin: "0 auto",    
    borderRadius: "8px" 
  }} 
/>

          
          {/* Botón de audio */}
          <Box display="flex" justifyContent="flex-end">
            <IconButton onClick={speakText} color="primary" aria-label="Escuchar">
              <VolumeUpIcon />
            </IconButton>
          </Box>

          <Typography className="quote">
            "En el Hospital San José cuidamos tu mente con el mismo amor que tu salud"
          </Typography>


          <Typography variant="h5">{currentStep.title}</Typography>


          <Box>
            {currentStep.details.map((item, idx) => {
              if (item.type === "check") {
                return (
                  <ListItem key={idx} sx={{ paddingLeft: 0 }}>
                    <ListItemIcon sx={{ minWidth: "35px" }}>
                      <ArrowForwardIosIcon
                        sx={{ color: "#6a4c93", fontSize: 18 }}
                      />
                    </ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItem>
                );
              }
              if (item.type === "subtitle") {
                return (
                  <Typography key={idx} className="subtitle">
                    {item.text}
                  </Typography>
                );
              }
              if (item.type === "highlight") {
                return (
                  <Typography key={idx} className="highlight">
                    {item.text}
                  </Typography>
                );
              }
              return (
                <Typography key={idx} className="normal-text">
                  {item.text}
                </Typography>
              );
            })}
          </Box>
        </Paper>
      </Fade>

      {/* Botones */}
      <Box className="guide-buttons">
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
        >
          Atrás
        </Button>
        <Button onClick={handleNext} variant="contained">
          {activeStep === steps.length - 1 ? "Finalizar guía" : "Siguiente"}
        </Button>
      </Box>
    </div>
  );
}

export default Guide;
