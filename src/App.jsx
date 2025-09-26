// src/App.jsx
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. STATE MANAGEMENT with useState
  // State for storing the list of posts
  const [posts, setPosts] = useState([]);
  // State to know if we are currently fetching data
  const [loading, setLoading] = useState(true);
  // State to store any potential error messages
  const [error, setError] = useState(null);

  // 2. SIDE EFFECT with useEffect
  // This effect runs only ONCE, after the component first renders,
  // because its dependency array `[]` is empty.
  useEffect(() => {
    // We define an async function inside the effect to use await
    const fetchPosts = async () => {
      try {
        // Fetch data from the JSONPlaceholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        
        // Update state with the fetched data
        setPosts(data);
        setError(null); // Clear any previous errors

      } catch (err) {
        // If an error occurs, update the error state
        setError(err.message);
        setPosts([]); // Clear previous posts
        
      } finally {
        // This runs regardless of success or error
        setLoading(false);
      }
    };

    // Call the function to execute the fetch operation
    fetchPosts();
  }, []); // <-- Empty dependency array means this effect runs once on mount

  // 3. CONDITIONAL RENDERING based on state
  // Show a loading message while fetching data
  if (loading) {
    return <div className="status-message">Loading posts...</div>;
  }

  // Show an error message if the fetch failed
  if (error) {
    return <div className="status-message error">Error: {error}</div>;
  }

  // Render the list of posts if data was fetched successfully
  return (
    <div className="app-container">
      <h1>Latest Posts</h1>
      <div className="posts-list">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;