export function Login(req, resp) {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) {
    return resp.status(400).json({ message: "falta alguma das informações" });
  }
  return resp
    .status(200)
    .json({ nome: nome, email: email, senha: senha, message: "login feito" });
}
