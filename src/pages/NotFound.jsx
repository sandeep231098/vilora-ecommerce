import { Link } from "react-router-dom";

import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="notfound-container">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Oops! The page you're looking for
        doesn't exist.
      </p>

      <Link to="/">
        <button>
          Back To Home
        </button>
      </Link>
    </div>
  );
}

export default NotFound;