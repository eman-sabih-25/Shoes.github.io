import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>Shoe<span>Zone</span></h2>
      <p>Comfort and style for every step.</p>

      {/* Link changes the page without a refresh */}
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>

      <p>Email: support@shoezone.example</p>
      {/* new Date().getFullYear() gives the current year */}
      <small>© {new Date().getFullYear()} ShoeZone. All rights reserved.</small>
    </footer>
  );
}

export default Footer;