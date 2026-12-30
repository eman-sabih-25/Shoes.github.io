import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      {/* Navbar is outside Routes, so it shows on every page */}
      <Navbar />

      {/* Routes shows only the page that matches the URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* :id is dynamic: /post/1, /post/2 ... */}
        <Route path="/post/:id" element={<PostDetails />} />
        {/* * means any other URL */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Footer is also outside Routes */}
      <Footer />
    </>
  );
}

export default App;