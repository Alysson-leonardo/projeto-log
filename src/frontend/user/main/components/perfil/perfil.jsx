import { useNavigate } from "react-router-dom";
export function Perfil() {
  const navigate = useNavigate();
  function atualizar(item) {
    alert(`atualizar: ${item}`);
    navigate(item);
  }
  return (
    <>
      <div>
        <p>nome</p>
        <p>numero da conta</p>
        <p>saldo</p>
      </div>
      <div>
        <div>
          <p>senha de letra</p>
          <button
            onClick={() => {
              atualizar("senha-letra");
            }}
          >
            Alterar
          </button>
        </div>
        <div>
          <p>senha da conta</p>
          <button
            onClick={() => {
              atualizar("senha-conta");
            }}
          >
            Alterar
          </button>
        </div>
        <div>
          <p>senha transação</p>
          <button
            onClick={() => {
              atualizar("senha-transacao");
            }}
          >
            Alterar
          </button>
        </div>
        <div>
          <p>telefone</p>
          <button
            onClick={() => {
              atualizar("telefone");
            }}
          >
            Alterar
          </button>
        </div>
      </div>
    </>
  );
}
