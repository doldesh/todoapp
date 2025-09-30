import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import auuthMiddleware from "./middleware/authMiddleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Get the file path from the URL of the current module
const __filename = fileURLToPath(import.meta.url);

//Get the directory name from the file path
const __dirname = dirname(__filename);

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to serve static files from the public directory
//Tell express to serve all files from the public folder as static files
//Any requests for css file will be resolved to the public directory
app.use(express.static(path.join(__dirname, "../public")));

// Serving up the HTML file from the public directory
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

//Routes
app.use("/auth", authRoutes);
app.use("/todos", auuthMiddleware, todoRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
