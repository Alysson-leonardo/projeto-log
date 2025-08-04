import { Link } from "react-router-dom";
function Main() {
  return (
    <>
      <div>
        <Link to="/main/perfil">perfil</Link>
        <Link to="/main/pix">pix</Link>
        <Link to="/main/transacao">Transferir</Link>
        <Link to="/main/historico-transacao">histotico de transações</Link>
      </div>
    </>
  );
}
export default Main;
