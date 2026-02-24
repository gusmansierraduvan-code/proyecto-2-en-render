import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Inicio</Link> |
      <Link to="/caracteristicas">Características</Link> |
      <Link to="/historia">Historia</Link>
       <Link to="/duvan">duvan</Link>
    </nav>
  )
}


export default Navbar
