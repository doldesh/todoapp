import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prismaClient.js";

const router = express.Router();

// Register a new user /auth/register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // Encrypt the password using bcrypt
  const hashedPassword = bcrypt.hashSync(password, 8);

  // Store the new user in the database
  try {
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
      },
    });

    // Default todo
    const defaultTodo = `Hello :) Add your first todo!`;
    await prisma.todo.create({
      data: {
        task: defaultTodo,
        userId: user.id,
      },
    });

    // Create a token
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({ token });
  } catch (err) {
    console.log(err);
    res.sendStatus(503);
  }
});

// Login an existing user
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  console.log("Login attempt:", username, password);

  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username,
      },
    });

    // Guard clause??
    // If we cannot find a user associated with that username, return out of function

    if (!user) {
      // Is the object message: "User not found" part of http header?
      return res.status(404).send({ message: "User not found" });
    }

    // If the password does not match, return out of function
    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
      return res.status(401).send({ message: "Invalid password" });
    }
    console.log(user);

    // Then we have a successful authentication
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({ token });
  } catch (err) {
    console.log(err.message);
    res.sendStatus(503);
  }
});

export default router;
