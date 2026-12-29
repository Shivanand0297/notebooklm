import express from "express";
import dotenv from "dotenv";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.ts";

dotenv.config({ path: ".env" });

const app = express();
const port = process.env.PORT;

app.all('/api/auth/{*any}', toNodeHandler(auth)); // Mount body-parsing middleware after the Better Auth handler.
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});