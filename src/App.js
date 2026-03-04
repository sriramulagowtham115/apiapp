import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulating API fetch
    setTimeout(() => {
      try {
        const data = [
          {
            id: 1,
            title: "Learning React Basics",
            body: "React is a popular JavaScript library used to build user interfaces. It helps developers create reusable components and build fast web applications."
          },
          {
            id: 2,
            title: "Understanding APIs in Web Development",
            body: "APIs allow applications to communicate with servers and exchange data. They are commonly used to fetch information like users, products, or posts."
          },
          {
            id: 3,
            title: "Importance of Responsive Design",
            body: "Responsive design ensures that websites work well on mobile, tablet, and desktop devices by adapting the layout according to screen size."
          },
          {
            id: 4,
            title: "What is JavaScript?",
            body: "JavaScript is a programming language used to add interactivity to websites. It allows developers to update content dynamically and communicate with APIs."
          },
          {
            id: 5,
            title: "Frontend vs Backend Development",
            body: "Frontend development focuses on the visual part of websites, while backend development handles servers, databases, and application logic."
          },
          {
            id: 6,
            title: "Why Learn Full Stack Development",
            body: "Full stack developers can work on both frontend and backend parts of applications, making them valuable in modern web development teams."
          }
        ];

        setPosts(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load posts");
        setLoading(false);
      }
    }, 1000);
  }, []);

  if (loading) return <h2 className="center">Loading posts...</h2>;
  if (error) return <h2 className="center">{error}</h2>;

  return (
    <div className="container">
      <h1>Tech Learning Posts</h1>

      <div className="grid">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;