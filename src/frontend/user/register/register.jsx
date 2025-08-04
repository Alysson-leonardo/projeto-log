import style from "./register.module.css";
import { useState } from "react";
function Register() {
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [sexo, setSexo] = useState("");
  const [CPF, setCPF] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaConfirm, setSenhaConfirm] = useState("");

  const registerRequest = async (e) => {
    e.preventDeafault();
    const request = await fetch("http://localhost:3300/register", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome,
        data,
        sexo,
        CPF,
        email,
        senha,
        senhaConfirm,
      }),
    });
    const response = await request.json();
    if (response.ok) {
      alert("registro feito");
    } else {
      alert(response.message);
    }
  };
  return (
    <>
      <div className={style.form}>
        <form onSubmit={registerRequest}>
          <label htmlFor="inome">
            Nome:
            <input
              type="text"
              name=""
              id="inome"
              onChange={(e) => setNome(e.target.value)}
            />
          </label>
          <label htmlFor="idata">
            Data de nascimento:
            <input
              type="date"
              name=""
              id="idata"
              onChange={(e) => setData(e.target.value)}
            />
          </label>
          <div className={style.sexo}>
            <p>Sexo</p>
            <label htmlFor="ifem">
              feminino
              <input
                type="radio"
                name="sexo"
                id="ifem"
                value={"fem"}
                onChange={(e) => setSexo(e.target.value)}
              />
            </label>
            <label htmlFor="imasc">
              masculino
              <input
                type="radio"
                name="sexo"
                id="imasc"
                value={"masc"}
                onChange={(e) => setSexo(e.target.value)}
              />
            </label>
          </div>
          <label htmlFor="icpf">
            CPF:
            <input
              type="text"
              name=""
              id="icpf"
              placeholder="000.000.000-00"
              onChange={(e) => setCPF(e.target.value)}
            />
          </label>
          <label htmlFor="iemail">
            Email:
            <input
              type="email"
              name=""
              id="iemail"
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label htmlFor="isenha">
            senha:
            <input
              type="password"
              name=""
              id="isenha"
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>
          <label htmlFor="iconfirmsenha">
            confirmar senha:
            <input
              type="password"
              name=""
              id="iconfirmsenha"
              onChange={(e) => setSenhaConfirm(e.target.value)}
            />
          </label>
        </form>
      </div>
    </>
  );
}
export default Register;
