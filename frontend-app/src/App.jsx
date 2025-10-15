import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("/api/posts");
      setPosts(res.data);
    } catch (error) {
      alert("Error fetching posts");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Add or update post
  const submitPost = async () => {
    try {
      if (editingId) {
        await axios.put(`/api/posts/${editingId}`, { title, content });
      } else {
        await axios.post("/api/posts", { title, content });
      }
      setTitle("");
      setContent("");
      setEditingId(null);
      fetchPosts();
    } catch (error) {
      alert("Error saving post");
    }
  };

  // Edit post
  const editPost = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post._id);
  };

  // Delete post
  const deletePost = async (id) => {
    try {
      await axios.delete(`/api/posts/${id}`);
      fetchPosts();
    } catch (error) {
      alert("Error deleting post");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Platform</h1>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 border rounded mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          className="w-full p-2 border rounded mb-2"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white py-2 px-4 rounded"
          onClick={submitPost}
          disabled={!title || !content}
        >
          {editingId ? "Update Post" : "Add Post"}
        </button>
      </div>

      <hr />

      <div>
        {posts.map((post) => (
          <div key={post._id} className="border p-4 rounded mb-4 shadow">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="mb-4">{post.content}</p>
            <button
              className="mr-2 bg-green-500 px-3 py-1 rounded text-white"
              onClick={() => editPost(post)}
            >
              Edit
            </button>
            <button
              className="bg-red-600 px-3 py-1 rounded text-white"
              onClick={() => deletePost(post._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
