
import { Link, Outlet } from "react-router-dom";

function Nav() {
  return (
  
    <div className="layout">
         <nav className="navBar">
         <ul>
          <li>
             <Link to="/">Home</Link>{" "}
          </li>
          <li>
            <Link to="/hombre">Hombre</Link> {" "}
          </li>
           <li>
            <Link to="/mujer">Mujer</Link>{" "}
          </li>
          <li>
             <Link to="/sale">Sale</Link>{" "}
          </li>
        </ul>

        <div className="cart" >
          <Link  to="/carrito">Carrito</Link>
        </div>
      </nav>
      <main className="contenido">
      <Outlet />
      </main>
    <div/>
    </div>);
}

export default Nav;

