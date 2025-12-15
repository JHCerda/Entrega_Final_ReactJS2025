import { Link } from "react-router-dom";
import { Nav } from "../Nav/Nav";

export const Header = () => {
  return (
    <header>
      <Link to={"/"}>LOGO</Link>
      <h1>Entrega Final ReactJS 2025</h1>
      <h2>* Comisión 25232 *</h2>
      <Nav />
    </header>
  );
};
