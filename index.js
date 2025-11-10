import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/mensaje", async (req, res) => {
  const userMessage = req.body.mensaje;

  const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer TU_API_KEY_MISTRAL",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "mistral-medium",
      messages: [{ role: "user", content: userMessage }]
    })
  });

  const data = await response.json();
  const aiReply = data.choices[0].message.content;
  res.send(aiReply);
});

app.listen(10000, () => console.log("Servidor listo en puerto 10000"));
