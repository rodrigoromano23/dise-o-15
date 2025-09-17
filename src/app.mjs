
//import dotenv from "dotenv";
//dotenv.config(); // Esto debe estar **primero**, antes de usar cualquier process.env
import "./config/env.mjs";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

import invitacionesRoutes from "./routes/invitacionesRoutes.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Rutas
app.use("/", invitacionesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log("SUPABASE_URL:", process.env.SUPABASE_URL ? "✔ OK" : "❌ undefined");
  console.log("SUPABASE_KEY:", process.env.SUPABASE_KEY ? "✔ OK" : "❌ undefined");

});

