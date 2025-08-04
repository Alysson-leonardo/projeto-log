import { useState } from "react";
import style from "./login.module.css";
function Login() {
  const [CPF, setCPF] = useState("");
  const [senha, setSenha] = useState("");
  const LoginRequest = async (e) => {
    e.preventDefault();
    const request = await fetch("http://localhost:3300/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        CPF,
        senha,
      }),
    });
    const response = await request.json();
    if (response.ok) {
      ("login feito");
    } else {
      alert(response.message);
    }
  };
  return (
    <>
      <div className={style.form}>
        <form onSubmit={LoginRequest}>
          <label htmlFor="iemail">
            CPF:
            <input
              type="text"
              placeholder="000.000.000-00"
              onChange={(e) => {
                setCPF(e.target.value);
              }}
            />
          </label>
          <label htmlFor="isenha">
            Senha:
            <input
              type="password"
              onChange={(e) => {
                setSenha(e.target.value);
              }}
            />
          </label>
          <button type="submit">Login</button>
        </form>
      </div>
    </>
  );
}
export default Login;
