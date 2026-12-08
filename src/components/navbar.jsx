import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navb">
      <Link to="/">accueil</Link>
      <Link to="/etudiants">etudiants</Link>
      <Link to="/contact">contact</Link>
    </div>
  );
}
export default Navbar;
