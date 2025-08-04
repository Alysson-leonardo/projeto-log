import { useNavigate } from "react-router-dom";
export function Transacao() {
  const navigate = useNavigate();
  const SendTransaction = (e) => {
    e.preventDefault();

    navigate("comprovante");
  };
  return (
    <>
      <div>
        <form onSubmit="">
          <label htmlFor="">
            Chave pix: <input type="text" name="" id="" />
          </label>
          <button type="submit"> fazer pix para essa chave</button>
        </form>
      </div>
      <div>
        <p>nome destinatario</p>
        <p>cpf destinatario</p>

        <form onSubmit={SendTransaction}>
          <label htmlFor="">
            Valor: <input type="number" />
          </label>
          <button type="submit">enviar</button>
        </form>
      </div>
    </>
  );
}
