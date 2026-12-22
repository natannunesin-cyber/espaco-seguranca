import {
  ShieldCheck,
  Building2,
  Users,
  FileText,
  ClipboardList,
  Settings
} from "lucide-react";

const modules = [
  {
    title: "Empresas",
    description: "Cadastro e gerenciamento de empresas.",
    icon: Building2
  },
  {
    title: "Usuários",
    description: "Controle de acesso e permissões.",
    icon: Users
  },
  {
    title: "Documentos",
    description: "Organização e compartilhamento seguro.",
    icon: FileText
  },
  {
    title: "Gestão de documentos",
    description: "Acompanhamento de documentos e vencimentos.",
    icon: ClipboardList
  },
  {
    title: "Configurações",
    description: "Personalização do sistema.",
    icon: Settings
  }
];

export default function Home() {
  return (
    <main className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <header style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          background: "#0d562b",
          color: "white",
          padding: 12,
          borderRadius: 12
        }}>
          <ShieldCheck size={30} />
        </div>

        <div>
          <h1 style={{ margin: 0, color: "#0d562b" }}>
            ESPAÇO Segurança do Trabalho
          </h1>
          <p style={{ margin: "6px 0 0", color: "#718078" }}>
            Sistema de Gestão
          </p>
        </div>
      </header>

      <section style={{ marginTop: 38 }}>
        <h2>Bem-vindo ao sistema</h2>
        <p style={{ color: "#718078" }}>
          Gerencie empresas, usuários e documentos em um só lugar.
        </p>
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 18,
        marginTop: 26
      }}>
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <article className="card" key={module.title}>
              <Icon size={28} color="#0d562b" />
              <h3>{module.title}</h3>
              <p style={{ color: "#718078", lineHeight: 1.5 }}>
                {module.description}
              </p>
            </article>
          );
        })}
      </section>

      <footer style={{
        marginTop: 40,
        borderTop: "1px solid #dce5df",
        paddingTop: 20,
        color: "#718078",
        fontSize: 13
      }}>
        ESPAÇO Segurança do Trabalho © 2026
      </footer>
    </main>
  );
}
