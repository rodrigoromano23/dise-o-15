import { createCanvas, loadImage } from "canvas";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { supabase } from "../config/supabase.mjs";  // 🔑 importamos Supabase

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const mostrarFormulario = (req, res) => {
  res.render("index");
};

export const confirmarAsistencia = async (req, res) => {
  try {
    const { nombre, cantidad } = req.body;

    if (!nombre || !cantidad) {
      return res.status(400).send("Debes ingresar un nombre y seleccionar cantidad");
    }

    // 🔑 Guardar en Supabase en lugar de Google Sheets
    const { error } = await supabase
      .from("invitados")
      .insert([{ nombre, cantidad }]);

    if (error) throw error;

    // 🎨 Crear invitación con Canvas (igual que antes)
    const width = 800, height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d");

    const fondo = await loadImage(path.join(__dirname, "../public/x.jpg"));
    ctx.drawImage(fondo, 0, 0, width, height);

    ctx.fillStyle = "#fff";
    ctx.font = "bold 40px serif";
    ctx.textAlign = "center";
    ctx.fillText("🎉 Invitación de 15 Años 🎉", width / 2, 80);

    ctx.fillStyle = "#000";
    ctx.font = "30px serif";
    ctx.fillText(`Invitado: ${nombre}`, width / 2, 300);
    ctx.fillText(`Personas confirmadas: ${cantidad}`, width / 2, 360);

    const fileName = `invitacion-${Date.now()}.png`;
    writeFileSync(
      path.join(__dirname, "../public", fileName),
      canvas.toBuffer("image/png")
    );

    res.render("confirmaciones", { nombre, cantidad, fileName });
  } catch (err) {
    console.error("❌ Error al confirmar asistencia:", err.message);
    console.error(err.stack);
    res.status(500).send("Hubo un error al confirmar tu asistencia: " + err.message);
  }
};
