import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    console.log("Email:", email);
    console.log("Senha:", senha);
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>AutoRent</h1>

        <p className="login-subtitle">
          Sistema de Gestão de Aluguel de Automóveis
        </p>

        <form onSubmit={handleLogin}>

          <label>Email</label>
          <input
            type="email"
            placeholder="Digite seu email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(event) =>
              setSenha(event.target.value)
            }
            required
          />

          <button type="submit">
            Entrar
          </button>

        </form>

        <p className="register-link">
          Ainda não possui uma conta?
          <a href="/cadastro"> Cadastre-se</a>
        </p>

      </div>
    </div>
  );
}
