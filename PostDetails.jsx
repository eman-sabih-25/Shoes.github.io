import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function PostDetails() {
  const { id } = useParams(); // reads the id from /post/:id

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs again whenever the id in the URL changes
  useEffect(() => {
    const controller = new AbortController();
    window.scrollTo(0, 0); // start at the top of the page
    setLoading(true);
    setError("");

    async function fetchPost() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controller.signal }
        );
        // A wrong id like /post/999 gives 404
        if (response.status === 404) throw new Error("Shoe not found.");
        if (!response.ok) throw new Error("Server error: " + response.status);

        setPost(await response.json());
        setLoading(false);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchPost();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="container status">
        <div className="spinner"></div>
        <p>Loading Shoes...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container status">
        <p>{error}</p>
        <Link to="/" className="button">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <article className="details">
        <span className="shoe-id">Shoe #{post.id}</span>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <strong className="price">Rs. {4499 + post.id * 500}</strong>
        <Link to="/" className="button">Back to Home</Link>
      </article>
    </main>
  );
}

export default PostDetails;