import { app } from "./backend/server-config.js";
const port = 3300;
app.listen(port, () => {
  console.log(`Server rodando na porta ${port}`);
});
