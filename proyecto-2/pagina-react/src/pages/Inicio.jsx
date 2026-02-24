import { Link } from "react-router-dom"

const Inicio = () => {
  return (
    <div>

      {/* HERO */}
      <section className="text-center py-5">
        <h2 className="display-4 fw-bold text-primary mb-3">
          Bienvenido a Mi Proyecto 🚀
        </h2>

        <p className="lead text-muted mb-4">
          Aplicación desarrollada con React, Vite y Bootstrap.
          Diseño moderno, rápido y completamente responsive.
        </p>

        <div className="d-flex justify-content-center gap-3">
          <Link to="/caracteristicas" className="btn btn-primary btn-lg px-4 shadow">
            Ver Características
          </Link>

          <Link to="/historia" className="btn btn-outline-dark btn-lg px-4">
            Conocer Historia
          </Link>
        </div>
      </section>

      {/* SECCIÓN RESUMEN */}
      <section className="row text-center mt-5 g-4">

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h3 className="fw-bold text-primary">⚡</h3>
            <h5>Velocidad</h5>
            <p className="text-muted">
              Gracias a Vite, la aplicación carga de forma ultrarrápida.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h3 className="fw-bold text-success">⚛️</h3>
            <h5>React</h5>
            <p className="text-muted">
              Componentes reutilizables y estructura limpia.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <h3 className="fw-bold text-danger">🎨</h3>
            <h5>Bootstrap</h5>
            <p className="text-muted">
              Diseño adaptable a todos los dispositivos.
            </p>
          </div>
        </div>

      </section>

    </div>
  )
}

export default Inicio
