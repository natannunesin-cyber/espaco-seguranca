import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <main className="coming-soon">
      <section className="coming-soon__card">
        <div className="coming-soon__mark">ES</div>
        <p className="coming-soon__eyebrow">ESPAÇO SEGURANÇA DO TRABALHO</p>
        <h1>Área em implantação</h1>
        <p>Esta funcionalidade será disponibilizada em uma próxima etapa, após a integração segura com o Supabase.</p>
        <Link href="/" className="coming-soon__link">Voltar ao site</Link>
      </section>
    </main>
  );
}
