import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        H.A.F.A. CO<span>.</span>
      </NavLink>

      <div className="search">
        <input type="text" placeholder="Cari baju, hoodie, jacket..." />
        <button type="button">🔍</button>
      </div>

      <div className="nav-menu">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Kategori</NavLink>
        <a href="#jual">Jual</a>
        <a href="#keranjang" className="cart" aria-label="Keranjang">
          🛒
          <span className="cart-count">0</span>
        </a>
        <a href="#login">Login</a>
      </div>
    </nav>
  )
}

export default Navbar
