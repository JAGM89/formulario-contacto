import UseFormulario from "../hooks/UseFormulario";

const Formulario = () => {
  const {
    correo,
    setCorreo,
    nombre,
    setNombre,
    mensaje,
    setMensaje,
    validarCorreo,
    handleSubmit,
    FormularioContacto,
  } = UseFormulario();

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <form className="card shadow p-4 col-6 align-items-center">
        
          <h4 className="mb-4 text-center">Formulario De Contacto</h4>
          <div className="col-6 mb-3 text-center">
            <input
              type="text"
              className="form-control"
            
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="col-6 mb-3">
            <input
              type="email"
              className="form-control"
              id="correo"
              name="correo"
              placeholder="ejemplo@correo.com"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>
          <div className="col-6 mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Mensaje"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
            />
          </div>

          <div className="col-6  mb-3">
            {" "}
            <br />
            <button
              type="submit"
              className="btn btn-success"
              onClick={FormularioContacto}
            >
              Enviar
            </button>
          </div>
        
      </form>
    </div>
  );
};

export default Formulario;
