export function FormChave() {
  return (
    <>
      <div>
        <form onSubmit="">
          <label htmlFor="">
            Chave pix:
            <input type="text" name="" id="" />
          </label>
          <label htmlFor="">
            telefone
            <input type="radio" name="tipochave" id="itel" />
          </label>
          <label htmlFor="">
            CPF
            <input type="radio" name="tipochave" id="icpf" />
          </label>
          <button type="submit">criar</button>
        </form>
      </div>
    </>
  );
}
