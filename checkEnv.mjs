// checkEnv.mjs
import dotenv from "dotenv";

dotenv.config(); // Cargar variables de entorno

console.log("🔑 Probando variables de entorno...");

console.log("GOOGLE_CLIENT_EMAIL:", process.env.GOOGLE_CLIENT_EMAIL ? "✔ OK" : "❌ undefined");
console.log("GOOGLE_PRIVATE_KEY:", process.env.GOOGLE_PRIVATE_KEY ? "✔ OK" : "❌ undefined");
console.log("SPREADSHEET_ID:", process.env.SPREADSHEET_ID ? "✔ OK" : "❌ undefined");
console.log("PORT:", process.env.PORT ? "✔ OK" : "❌ undefined");

// Opcional: ver la longitud de la clave privada (no imprimir todo por seguridad)
if (process.env.GOOGLE_PRIVATE_KEY) {
  console.log("Longitud de GOOGLE_PRIVATE_KEY:", process.env.GOOGLE_PRIVATE_KEY.length);
}
