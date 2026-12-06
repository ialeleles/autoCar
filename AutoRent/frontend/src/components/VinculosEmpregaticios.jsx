
export default function VinculosEmpregaticios({
  vinculos,
  setVinculos
}) {

  function adicionarVinculo() {
    if (vinculos.length >= 3) {
      return;
    }

    setVinculos([
      ...vinculos,
      {
        empregador: "",
        rendimento: ""
      }
    ]);
  }

  function removerVinculo(index) {
    setVinculos(
      vinculos.filter((_, i) => i !== index)
    );
  }

  function atualizarVinculo(index, campo, valor) {
    setVinculos(
      vinculos.map((vinculo, i) =>
        i === index
          ? { ...vinculo, [campo]: valor }
          : vinculo
      )
    );
  }

  return (
    <div className="vinculos-container">

      <h3>Vínculos empregatícios</h3>

      <p className="vinculos-descricao">
        Cadastre até três empregadores e seus rendimentos.
      </p>

      {vinculos.map((vinculo, index) => (
        <div className="vinculo-card" key={index}>

          <h4>Vínculo {index + 1}</h4>

          <label>Entidade empregadora</label>

          <input
            type="text"
            placeholder="Nome da empresa"
            value={vinculo.empregador}
            onChange={(e) =>
              atualizarVinculo(
                index,
                "empregador",
                e.target.value
              )
            }
            required
          />

          <label>Rendimento mensal (R$)</label>

          <input
            type="number"
            placeholder="Ex: 2500"
            min="0.01"
            step="0.01"
            value={vinculo.rendimento}
            onChange={(e) =>
              atualizarVinculo(
                index,
                "rendimento",
                e.target.value
              )
            }
            required
          />

          {vinculos.length > 1 && (
            <button
              type="button"
              className="remove-button"
              onClick={() => removerVinculo(index)}
            >
              Remover vínculo
            </button>
          )}

        </div>
      ))}

      <button
        type="button"
        className="add-button"
        onClick={adicionarVinculo}
        disabled={vinculos.length >= 3}
      >
        {vinculos.length >= 3
          ? "Limite atingido"
          : "+ Adicionar vínculo"}
      </button>

      <p className="vinculos-contador">
        {vinculos.length} de 3 vínculos cadastrados
      </p>

    </div>
  );
}
