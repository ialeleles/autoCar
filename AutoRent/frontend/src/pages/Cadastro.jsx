import { useState } from "react";
import { Link } from "react-router-dom";
import VinculosEmpregaticios from "../components/vinculosEmpregaticios";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [perfil, setPerfil] = useState("cliente");

  const [cpf, setCpf] = useState("");
  const [rg, setRg] = useState("");
  const [endereco, setEndereco] = useState("");
  const [profissao, setProfissao] = useState("");

  const [tipoAgente, setTipoAgente] = useState("empresa");
  const [cnpj, setCnpj] = useState("");

  const [vinculos, setVinculos] = useState([
    {
      empregador: "",
      rendimento: ""
    }
  ]);

  function handleCadastro(event) {
    event.preventDefault();

    const dados = {
      nome,
      email,
      senha,
      perfil,

      ...(perfil === "cliente"
        ? {
            cpf,
            rg,
            endereco,
            profissao,
            vinculos
          }
        : {
            tipoAgente,
            cnpj,
            endereco
          })
    };

    console.log("Dados do cadastro:", dados);

    alert("Cadastro recebido com sucesso!");
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>AutoCar</h1>

        <p className="login-subtitle">
          Crie sua conta para acessar o sistema
        </p>

        <form onSubmit={handleCadastro}>

          <label>Nome completo / Organização</label>

          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />

          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Senha</label>

          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            minLength={6}
            required
          />

          <label>Tipo de usuário</label>

          <select
            value={perfil}
            onChange={(e) => setPerfil(e.target.value)}
          >
            <option value="cliente">Cliente</option>
            <option value="agente">Agente</option>
          </select>

          {perfil === "cliente" ? (
            <>
              <h3>Dados do cliente</h3>

              <label>CPF</label>

              <input
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                required
              />

              <label>RG</label>

              <input
                value={rg}
                onChange={(e) => setRg(e.target.value)}
                required
              />

              <label>Endereço</label>

              <input
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />

              <label>Profissão</label>

              <input
                value={profissao}
                onChange={(e) => setProfissao(e.target.value)}
                required
              />

              <VinculosEmpregaticios
                vinculos={vinculos}
                setVinculos={setVinculos}
              />
            </>
          ) : (
            <>
              <h3>Dados do agente</h3>

              <label>Tipo de agente</label>

              <select
                value={tipoAgente}
                onChange={(e) => setTipoAgente(e.target.value)}
              >
                <option value="empresa">Empresa</option>
                <option value="banco">Banco</option>
              </select>

              <label>CNPJ</label>

              <input
                value={cnpj}
                onChange={(e) => setCnpj(e.target.value)}
                required
              />

              <label>Endereço da organização</label>

              <input
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit">
            Criar conta
          </button>

        </form>

        <p className="register-link">
          Já possui uma conta?
          <Link to="/"> Fazer login</Link>
        </p>

      </div>
    </div>
  );
}
