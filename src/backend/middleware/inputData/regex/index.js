export const Regexs = {
  email: /^[a-zA-Z0-9][\w.-]{2,}@(gmail|hotmail|outlook)\.com$/,
  senha: /^(?=\S{8,})[a-zA-Z0-9!@#$?%^&*()_+\-=[\]{}.]{8,}$/,
  data: /^(19\d{2}|20[0-1]\d|202[0-4])-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/,
  sexo: /^(feminino|masculino|nao-binario|prefiro-nao-dizer)$/,
  celular: /^\(?[1-9]{2}\)?\s?9[1-9][0-9]{3}-?[0-9]{4}$/,
  nome: /^[a-zA-Z]{2,}(?: [a-zA-Z])*$/,
  cpf: /^([0-9]{11}|[0-9]{3}\.[0-9]{3}\.[0-9]{3}-[0-9]{2})$/,
};
