const Encabezado = () => {
  return (
    <header
      className="text-white position-relative overflow-hidden w-100"
      style={{ minHeight: "60vh" }}
    >
      <div
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
          opacity: 0.9,
          zIndex: 0,
        }}
      ></div>

      <div className="container position-relative z-1 py-5 text-center">
        <h1 className="display-3 fw-bold mb-3">Mi sitio con React & Vite 🚀</h1>

        <p className="lead mb-4">Desarrollo moderno, rápido y con estilo</p>

        <div className="d-flex justify-content-center gap-3">
          <button className="btn btn-light btn-lg px-4 fw-semibold shadow">
            Ver más
          </button>
          <button className="btn btn-outline-light btn-lg px-4 fw-semibold">
            Contacto
          </button>
        </div>
      </div>
    </header>
  )
}

export default Encabezado
