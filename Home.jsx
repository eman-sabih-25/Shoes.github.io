import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=9";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  // Runs on first load and again when Refresh is clicked
  useEffect(() => {
    const controller = new AbortController(); // used to cancel old requests

    async function fetchPosts() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error("Server error: " + response.status);

        setPosts(await response.json());
        setLoading(false);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchPosts();
    return () => controller.abort(); // cleanup
  }, [refreshCount]);

  function handleRefresh() {
    setLoading(true);
    setError("");
    setRefreshCount(refreshCount + 1);
  }

  return (
    <>
      <header className="hero">
        <h1>Find your perfect pair</h1>
        <p>Stylish and comfortable shoes for every day.</p>
      </header>

      <main className="container">
        <h2>New Arrivals</h2>

        {loading ? (
          <div className="status">
            <div className="spinner"></div>
            <p>Loading Shoes...</p>
          </div>
        ) : error ? (
          <div className="status">
            <p>Could not load shoes. {error}</p>
            <button className="button" onClick={handleRefresh}>Try again</button>
          </div>
        ) : (
          <>
            <div className="toolbar">
              <button className="button" onClick={handleRefresh}>Refresh</button>
            </div>

            <div className="grid">
              {posts.map((post) => (
                // The whole card is a Link to its details page
                <Link to={`/post/${post.id}`} className="card" key={post.id}>
                  <span className="shoe-id">Shoe #{post.id}</span>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <strong className="price">Rs. {4499 + post.id * 500}</strong>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default Home;