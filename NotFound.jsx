import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container status">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="button">Go back Home</Link>
    </main>
  );
}

export default NotFound;