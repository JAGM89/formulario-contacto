import { useState } from "react";
import Swal from "sweetalert2";

const UseFormulario = () => {
  const [correo, setCorreo] = useState("");
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Función para validar correo
  const validarCorreo = (email) => {
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexCorreo.test(email);
  };

  const FormularioContacto = (e) => {
    e.preventDefault(); // evita refrescar la página

    if (nombre.trim() === "") {
      AlertaNombre();
    } else if (correo.trim() === "") {
      AlertaCorreo("❌ El campo correo está vacío");
    } else if (!validarCorreo(correo)) {
      AlertaCorreo("❌ Ingrese un correo válido (ej: usuario@dominio.com)");
    } else if (mensaje.trim() === "") {
      AlertaMensaje();
    } else {
      AlertaEnviada();
      // aquí podrías enviar el formulario al backend
       // 🔹 limpiar inputs después del envío correcto
      setCorreo("");
      setNombre("");
      setMensaje("");
    }
  };

  // Alertas
  const AlertaCorreo = (mensaje) => {
    Swal.fire({
      icon: "error",
      title: "Correo inválido",
      text: mensaje,
      confirmButtonText: "Reintentar",
    });
  };

  const AlertaNombre = () => {
    Swal.fire({
      icon: "error",
      title: "Nombre vacío",
      text: "❌ Ingrese un nombre",
      confirmButtonText: "Reintentar",
    });
  };

  const AlertaMensaje = () => {
    Swal.fire({
      icon: "error",
      title: "Mensaje vacío",
      text: "❌ Ingrese un mensaje",
      confirmButtonText: "Reintentar",
    });
  };

  const AlertaEnviada = () => {
    Swal.fire({
      icon: "success",
      title: "¡Enviado!",
      text: "✅ Gracias por su mensaje",
      confirmButtonText: "Aceptar",
    });
  };

  return {
    correo,
    setCorreo,
    nombre,
    setNombre,
    mensaje,
    setMensaje,
    FormularioContacto,
  };
};

export default UseFormulario;
