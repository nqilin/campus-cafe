import { NavLink } from "react-router";

function Navbar(props) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🍽️ WU Campus Café</div>

      <div className="navbar-links">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>

        <NavLink to="/menu" className="nav-link">
          Menu
        </NavLink>

        <NavLink to="/cart" className="nav-link">
          Cart
          {props.cartCount > 0 && (
            <span className="cart-badge">{props.cartCount}</span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;