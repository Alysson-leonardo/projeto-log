import { Outlet } from "react-router-dom";
import { FormChave } from "./formChaves/formChaves";
import { useState } from "react";

export function Pix() {
  const [formDisplay, setFormDisplay] = useState(false);
  function CriarChave() {
    const r = prompt("Criar chave aleatoria[1] ou personalizada[2]");
    if (r == 1) {
      setFormDisplay(false);
      alert("chave aletoria criada");
    } else if (r == 2) {
      setFormDisplay(true);
    }
  }
  return (
    <>
      <div>
        <div>
          <p>chave pix</p>
          <button>Deletar</button>
        </div>
        <button onClick={CriarChave}>Criar chave pix</button>
        <div style={{ display: formDisplay ? "block" : "none" }}>
          <FormChave></FormChave>
        </div>
      </div>
    </>
  );
}
