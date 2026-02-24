const Historia = () => {
  return (
    <div>
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-primary">
          Historia del Proyecto
        </h2>
        <p className="text-muted">
          Cómo comenzó todo y hacia dónde vamos 🚀
        </p>
      </div>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h5 className="fw-bold text-info">📌 Inicio</h5>
            <p className="text-muted">
              El proyecto comenzó como una práctica académica para aprender
              React y el manejo de rutas con React Router.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h5 className="fw-bold text-success">⚙️ Desarrollo</h5>
            <p className="text-muted">
              Se implementó una arquitectura basada en componentes reutilizables,
              aplicando diseño responsive con Bootstrap.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h5 className="fw-bold text-danger">🚀 Futuro</h5>
            <p className="text-muted">
              El siguiente paso es agregar funcionalidades dinámicas,
              conexión a APIs y mejoras visuales avanzadas.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Historia
