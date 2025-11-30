import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <Link to="/destinos" className="footer-link">Destinos</Link>
      <Link to="/ofertas" className="footer-link">Ofertas</Link>
      <Link to="/contato" className="footer-link">Contato</Link>
    </footer>
  );
}

export default Footer;
