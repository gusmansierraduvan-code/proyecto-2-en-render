const Pie = () => {
  return (
    <footer className="bg-black text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* Marca */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-info">MiApp 🚀</h5>
            <p className="text-light small">
              Proyecto desarrollado con React, Vite y Bootstrap.
              Diseño moderno y responsive.
            </p>
          </div>

          {/* Enlaces */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold">Navegación</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none text-light">Inicio</a></li>
              <li><a href="/caracteristicas" className="text-decoration-none text-light">Características</a></li>
              <li><a href="/historia" className="text-decoration-none text-light">Historia</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold">Contacto</h6>
            <p className="small mb-1">📧 correo@ejemplo.com</p>
            <p className="small">📍 Tu Ciudad, País</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center small">
          © 2026 - Proyecto React | Todos los derechos reservados
        </div>
      </div>
    </footer>
  )
}

export default Pie
