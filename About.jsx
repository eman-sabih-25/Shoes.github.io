import { Link } from "react-router-dom";

function About() {
  return (
    <main className="container">
      <h1>About ShoeZone</h1>
      <p className="intro">
        ShoeZone is an online shoe store for people who want comfort and style
        at a fair price.
      </p>

      <h2>Our story</h2>
      <p>
        ShoeZone started with a simple idea: buying good shoes should be easy.
        We choose designs that work for college, office and weekends.
      </p>

      <h2>Why choose us</h2>
      <ul className="reasons">
        <li>Comfortable shoes for all-day wear</li>
        <li>Clear prices in rupees</li>
        <li>Fresh styles in New Arrivals</li>
      </ul>

      <Link to="/" className="button">See our shoes</Link>
    </main>
  );
}

export default About;