const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let datos = {};

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

app.post("/datos", (req, res) => {
  datos = req.body;
  console.log("Datos recibidos:", datos);
  res.send("OK");
});

app.get("/datos", (req, res) => {
  res.json(datos);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});