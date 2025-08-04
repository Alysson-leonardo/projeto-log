export function data(regex, value) {
  if (regex.test(value)) {
    const [ano, mes, dia] = value.split("-");
    const dataNascimento = new Date(Number(ano), Number(mes) - 1, Number(dia));
    const dataAtual = new Date();
    const limite = new Date();
    limite.setFullYear(dataAtual.getFullYear() - 18);
    if (dataNascimento < limite) {
      return { valid: true, message: "tem mais de 18 anos" };
    } else {
      return { valid: false, message: "Precisa ter mais de 18 anos" };
    }
  } else {
    console.log("formato invalido");
    return { valid: false, message: "formato invalido" };
  }
}

export function cpf(regex, value) {
  if (regex.test(value)) {
    let CPF = value;
    if (value.includes(".")) {
      CPF = value.replace(/\D/g, "");
    }
    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(CPF[i]) * (10 - i);
    }
    let primeiroDigito = (soma * 10) % 11;
    if (primeiroDigito === 10 || primeiroDigito === 11) {
      primeiroDigito = 0;
    }
    if (primeiroDigito != parseInt(CPF[9])) {
      return { status: false, message: "CPF  Invalido" };
    }
    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(CPF[i]) * (11 - i);
    }
    let segundoDigito = (soma * 10) % 11;
    if (segundoDigito === 10 || segundoDigito === 11) {
      segundoDigito = 0;
    }
    if (segundoDigito != parseInt(CPF[10])) {
      return { status: false, message: "CPF  Invalido" };
    }
    //VALIDO
    return { status: true, message: "CPF Valido" };
  } else {
    return { valid: false, message: `CPF Invalido!` };
  }
}
export function celular(regex, value) {
  if (regex.test(value)) {
    const numero_celular = value.replace(/\D/g, "");
    return { status: true, message: numero_celular };
  } else {
    const numero_celular = value.replace(/\D/g, "");
    if (numero_celular.length == 8) {
      return {
        status: false,
        message: "esqueceu o DDD e o '9' ou o numero está incompleto",
      };
    } else if (numero_celular.length == 9) {
      return { status: false, message: "está faltando o DDD" };
    } else if (numero_celular.length == 10 && value[2] != 9) {
      return {
        status: false,
        message: "Talvez esteja faltando o '9' antes do numero",
      };
    } else if (numero_celular.length > 11) {
      return { status: false, message: "possui digitos a mais" };
    }
    return { status: false, message: "numero invalido" };
  }
}
export function padrao(regex, value, tipo) {
  if (regex.test(value)) {
    return { status: true, message: `${tipo} Valido` };
  } else {
    return { status: false, message: `${tipo} Invalido` };
  }
}
export function senha(regex, value) {
  if (regex.test(value)) {
    return { status: true, message: "senha Valida" };
  } else {
    if (value.length < 8) {
      return {
        status: false,
        message: "a senha precisa ter no minimo 8 caracteres",
      };
    }
    return { status: false, message: "senha Invalida" };
  }
}

export const Treatments = {
  data,
  cpf,
  celular,
  padrao,
  senha,
};
