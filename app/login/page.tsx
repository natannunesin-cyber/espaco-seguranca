"use client";

import { useState } from "react";
import { ShieldCheck, LockKeyhole, Mail, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <main className="login-page">
      <a href="/" className="back-link">
        <ArrowLeft size={17} /> Voltar ao site
      </a>

      <section className="login-card">
        <div className="login-logo">
          <ShieldCheck size={38} />
        </div>

        <h1>ESPAÇO</h1>
        <p className="subtitle">SEGURANÇA DO TRABALHO</p>

        <div className="divider" />

        <h2>Área do Cliente</h2>
        <p className="description">
          Entre com seus dados para acessar os documentos e informações da sua empresa.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("A conexão com o sistema de autenticação será ativada na próxima etapa.");
        }}>
          <label>E-mail</label>
          <div className="field">
            <Mail size={18} />
            <input
              type="email"
              placeholder="seuemail@empresa.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Senha</label>
          <div className="field">
            <LockKeyhole size={18} />
            <input
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit">Entrar na minha conta</button>
        </form>

        <p className="security-note">
          <LockKeyhole size={14} />
          Ambiente de acesso restrito.
        </p>
      </section>

      <style jsx global>{`
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #edf5ef, #f8faf8);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 18px;
          font-family: Arial, Helvetica, sans-serif;
          position: relative;
        }
        .back-link {
          position: absolute;
          top: 28px;
          left: 6%;
          color: #175534;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: bold;
          text-decoration: none;
        }
        .login-card {
          background: white;
          width: 100%;
          max-width: 440px;
          padding: 42px;
          border-radius: 
