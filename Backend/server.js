import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 3000;

// MongoDB connection (local ya MongoDB Atlas URI yahan daalein)
mongoose.connect("mongodb://localhost:27017/blogDB", {});
const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB");
});

// Middleware
app.use(cors());
app.use(express.json());

// Blog Schema
const blogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: Date,
  },
  { versionKey: false }
);

const Blog = mongoose.model("Blog", blogSchema);

// Routes

// Get all posts
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await Blog.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


  app.post("/api/posts/",async(req,res) =>{
    const blogPosts =new Blog({
      title: req.body.title,
      content: req.body.connect,
    });
  try {
    const savedPost = await blogPost.save();
    res.status(201).json(savedPost);

  }catch (error) {
    res.status(400).json({message:error.message})
  }
 });



// Update post
app.put("/api/posts/:id", async (req, res) => {
  try {
    const updatedPost = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        content: req.body.content,
        updatedAt: Date.now(),
      },
      { new: true }
    );
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



// Delete post
app.delete("/api/posts/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
