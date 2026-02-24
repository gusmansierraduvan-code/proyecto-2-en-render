const Caracteristicas = () => {
  return (
    <div>
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5 text-primary">
          Características del Proyecto
        </h2>
        <p className="text-muted">
          Tecnologías modernas y buenas prácticas aplicadas
        </p>
      </div>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-3">
            <div className="fs-1 text-primary mb-3">⚡</div>
            <h5 className="fw-bold">Rendimiento Rápido</h5>
            <p className="text-muted">
              Construido con Vite para una carga ultrarrápida.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-3">
            <div className="fs-1 text-success mb-3">⚛️</div>
            <h5 className="fw-bold">Componentes Reutilizables</h5>
            <p className="text-muted">
              Estructura modular utilizando React.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0 text-center p-3">
            <div className="fs-1 text-danger mb-3">🎨</div>
            <h5 className="fw-bold">Diseño Responsive</h5>
            <p className="text-muted">
              Adaptable a dispositivos móviles y escritorio.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Caracteristicas
