import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../user/login/login";
import Register from "../user/register/register";
import Main from "../user/main/main";
import { Pix } from "../user/main/components/pix/pix";
import { Perfil } from "../user/main/components/perfil/perfil";
import { UpdateSenhaConta } from "../user/main/components/perfil/components/updatePassword";
import { UpdateSenhaLetra } from "../user/main/components/perfil/components/updateLetterpassword";
import { UpdateTelefone } from "../user/main/components/perfil/components/updateTel";
import { UpdateTransacaoSenha } from "../user/main/components/perfil/components/updateTranpassword";
import { FormChave } from "../user/main/components/pix/formChaves/formChaves";
import { Transacao } from "../user/main/components/transaction/transaction";
import { Comprovante } from "../user/main/components/transaction/comprovante";
import { Historico } from "../user/main/components/history/history";
import { Admin } from "../admin/admin";
export function Routers() {
  return (
    <Router>
      <Routes>
        <Route path="/">
          <Route index element={<Login></Login>}></Route>
          <Route path="/login" element={<Login></Login>}></Route>
          <Route path="/register" element={<Register></Register>}></Route>
        </Route>
        <Route path="/main">
          <Route index element={<Main></Main>}></Route>
          <Route path="perfil">
            <Route index element={<Perfil />}></Route>
            <Route path="senha-letra" element={<UpdateSenhaLetra />}></Route>
            <Route path="senha-conta" element={<UpdateSenhaConta />}></Route>
            <Route
              path="senha-transacao"
              element={<UpdateTransacaoSenha />}
            ></Route>
            <Route path="telefone" element={<UpdateTelefone />}></Route>
          </Route>
          <Route path="pix" element={<Pix></Pix>}></Route>
          <Route path="transacao">
            <Route index element={<Transacao />}></Route>
            <Route path="comprovante" element={<Comprovante />}></Route>
          </Route>
          <Route
            path="historico-transacao"
            element={<Historico></Historico>}
          ></Route>
        </Route>

        <Route path="/admin" element={<Admin></Admin>}></Route>
      </Routes>
    </Router>
  );
}
