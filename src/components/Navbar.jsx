import { NavLink } from 'react-router-dom'

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `px-3 py-2 rounded-lg whitespace-nowrap ${
      isActive
        ? 'text-blue-600 font-bold bg-blue-50'
        : 'text-gray-600 hover:text-blue-600'
    }`

  return (
    <header className="w-full bg-white shadow-md">
      <nav className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold text-blue-600">
          TechStore
        </h1>

        <div className="flex flex-wrap justify-center gap-3">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/listagem" className={linkStyle}>
            Listagem
          </NavLink>

          <NavLink to="/item/1" className={linkStyle}>
            Detalhes
          </NavLink>
        </div>

      </nav>
    </header>
  )
}

export default Navbar