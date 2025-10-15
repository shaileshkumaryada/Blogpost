import React, { useEffect, useState } from "react";
import axios from "axios";

function BlogApp() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("/api/posts");
      setPosts(res.data);
    } catch {
      alert("Error fetching posts");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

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
    } catch {
      alert("Error saving post");
    }
  };

  const editPost = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post._id);
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(`/api/posts/${id}`);
      fetchPosts();
    } catch {
      alert("Error deleting post");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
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
          rows={4}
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

      <hr className="mb-6" />

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <div key={post._id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-3">{post.title}</h2>
            <p className="text-gray-700 mb-4">{post.content}</p>
            <div className="flex justify-between">
              <button
                className="bg-green-500 text-white px-3 py-1 rounded"
                onClick={() => editPost(post)}
              >
                Edit
              </button>
              <button
                className="bg-red-600 text-white px-3 py-1 rounded"
                onClick={() => deletePost(post._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogApp;
