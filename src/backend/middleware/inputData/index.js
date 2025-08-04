import { Regexs } from "./regex/index.js";
import { Treatments } from "./treatments/index.js";
export function InputData(req, resp, next) {
  for (const [chave, valor] of Object.entries(req.body)) {
    const tratamento = Object.keys(Treatments).includes(chave)
      ? chave
      : "padrao";

    const response = Treatments[tratamento](Regexs[chave], valor, chave);
    if (!response.status) {
      req.info = { status: false, message: response.message };
      return next();
    }
  }
  req.info = { status: true, message: "todas as informações estão validas" };
  next();
}
