const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

dotenv.config();
console.log("JWT_SECRET from env =", process.env.JWT_SECRET);
const app = express();

app.use(cors());
app.use(express.json());

// ===== CONNECT DB =====
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// ===== USER MODEL =====
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// ===== POST MODEL =====
const PostSchema = new mongoose.Schema({
  title: String,
  description: String,
  content: String,
  userId: String,
  username: String,
  createdAt: { type: Date, default: Date.now }
});
const Post = mongoose.model("Post", PostSchema);

// ===== AUTH MIDDLEWARE =====
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// ===== REGISTER =====
app.post("/register", async (req, res) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ username: req.body.username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists. Please login instead." });
    }

    const hashed = await bcrypt.hash(req.body.password, 10);
    const user = await User.create({
      username: req.body.username,
      password: hashed
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    res.json({ token, username: user.username });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ===== LOGIN =====
app.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
  res.json({ token, username: user.username });
});

// ===== CREATE POST =====
app.post("/posts", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  
  const post = await Post.create({
    title: req.body.title,
    description: req.body.description,
    content: req.body.content,
    userId: req.userId.toString(),
    username: user.username
  });

  res.json(post);
});

app.get("/posts", auth, async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

app.get("/posts/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

app.put("/posts/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.userId !== req.userId.toString()) return res.status(403).json({ error: "Unauthorized" });

  post.title = req.body.title || post.title;
  post.description = req.body.description || post.description;
  post.content = req.body.content || post.content;

  await post.save();
  res.json({ message: "Post updated", post });
});

app.delete("/posts/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.userId !== req.userId.toString()) return res.status(403).json({ error: "Unauthorized" });

  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted" });
});

// ===== DELETE ALL POSTS (for cleanup) =====
app.delete("/posts", auth, async (req, res) => {
  await Post.deleteMany({});
  res.json({ message: "All posts deleted" });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
