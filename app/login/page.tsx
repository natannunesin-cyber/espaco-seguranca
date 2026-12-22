"use client";

import { useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Mail,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    alert(
      "A tela está funcionando. A autenticação segura pelo Supabase será conectada na próxima etapa."
    );
  }

  return (
    <main className="login-page">
      <a href="/" className="back-link">
        <ArrowLeft size={18} />
        Voltar ao site
      </a>

      <section className="login-card">
        <div className="login-logo">
          <ShieldCheck size={40} />
        </div>

        <h1>ESPAÇO</h1>
        <p className="brand-subtitle">SEGURANÇA DO TRABALHO</p>

        <div className="divider" />

        <h2>Área do Cliente</h2>

        <p className="description">
          Acesse o ambiente exclusivo da sua empresa para consultar
          documentos, informações e serviços.
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">E-mail</label>

          <div className="input-box">
            <Mail size={19} />
            <input
              id="email"
              type="email"
              placeholder="seuemail@empresa.com.br"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <label htmlFor="senha">Senha</label>

          <div className="input-box">
            <LockKeyhole size={19} />

            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="show-password"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            >
              {mostrarSenha ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="submit-button">
            Entrar na minha conta
          </button>
        </form>

        <div className="security-note">
          <LockKeyhole size={15} />
          Ambiente de acesso restrito e protegido.
        </div>
      </section>

      <footer className="login-footer">
        © {new Date().getFullYear()} ESPAÇO Segurança do Trabalho
      </footer>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
        }

        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #edf5ef, #f8faf8);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          position: relative;
        }

        .back-link {
          position: absolute;
          top: 28px;
          left: 6%;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #175534;
          text-decoration: none;
          font-size: 14px;
          font-weight: bold;
        }

        .login-card {
          width: 100%;
          max-width: 450px;
          padding: 42px;
          background: white;
          border: 1px solid #e2ece5;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(23, 71, 45, 0.09);
          text-align: center;
        }

        .login-logo {
          width: 68px;
          height: 68px;
          margin: 0 auto 15px;
          border-radius: 17px;
          background: #0d562b;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card h1 {
          color: #104d31;
          font-size: 29px;
          letter-spacing: 2px;
          margin: 0;
        }

        .brand-subtitle {
          color: #78877d;
          font-size: 9px;
          letter-spacing: 2px;
          margin-top: 6px;
        }

        .divider {
          height: 1px;
          background: #e6eee8;
          margin: 28px 0;
        }

        .login-card h2 {
          color: #173e2a;
          font-size: 25px;
          margin: 0 0 12px;
        }

        .description {
          color: #718077;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .login-card form {
          text-align: left;
        }

        .login-card label {
          display: block;
          color: #344c3c;
          font-size: 13px;
          font-weight: bold;
          margin: 18px 0 8px;
        }

        .input-box {
          height: 51px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 13px;
          border: 1px solid #dce7df;
          border-radius: 9px;
          color: #65806e;
        }

        .input-box:focus-within {
          border-color: #20854b;
        }

        .input-box input {
          width: 100%;
          min-width: 0;
          height: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: #26372d;
          font-size: 14px;
        }

        .show-password {
          border: 0;
          background: transparent;
          color: #65806e;
          cursor: pointer;
          padding: 5px;
          display: flex;
          align-items: center;
        }

        .submit-button {
          width: 100%;
          margin-top: 27px;
          padding: 16px;
          border: 0;
          border-radius: 9px;
          background: #0d562b;
          color: white;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s;
        }

        .submit-button:hover {
          background: #176c3b;
        }

        .security-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #78877d;
          font-size: 11px;
          margin-top: 27px;
        }

        .login-footer {
          position: absolute;
          bottom: 20px;
          color: #829087;
          font-size: 11px;
          text-align: center;
        }

        @media (max-width: 500px) {
          .login-card {
            padding: 32px 23px;
          }

          .back-link {
            top: 20px;
            left: 20px;
          }
        }
      `}</style>
    </main>
  );
}
