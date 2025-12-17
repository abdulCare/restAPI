import express from "express";
import cors from "cors";
import blogData from "../src/data/blogData.json" assert { type: "json" };

const { posts, tags, profile, popularPosts, settings } = blogData;

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

app.get("/api/health", (_, res) => {
  res.json({ status: "ok" });
});

app.get("/api/posts", (_, res) => {
  res.json(posts);
});

app.get("/api/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});

app.get("/api/tags", (_, res) => {
  res.json(tags);
});

app.get("/api/profile", (_, res) => {
  res.json(profile);
});

app.get("/api/popular-posts", (_, res) => {
  res.json(popularPosts);
});

app.get("/api/settings", (_, res) => {
  res.json(settings);
});

app.listen(PORT, () => {
  console.log(`REST API listening on http://localhost:${PORT}`);
});
