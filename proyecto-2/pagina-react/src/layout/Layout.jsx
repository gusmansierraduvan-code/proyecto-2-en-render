import Encabezado from "../components/Encabezado"
import Navbar from "../components/Navbar"
import Pie from "../components/Pie"
import { Outlet } from "react-router-dom"

const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      <Encabezado />
      <Navbar />

      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="bg-white p-4 rounded shadow-sm">
            <Outlet />
          </div>
        </div>
      </main>

      <Pie />
      
    </div>
  )
}

export default Layout
