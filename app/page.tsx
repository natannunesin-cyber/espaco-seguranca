```tsx
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Building2,
  HardHat,
  Stethoscope,
  ClipboardCheck,
  FileText,
  Users,
  Phone,
  Mail,
  MapPin,
  LockKeyhole,
  CheckCircle2,
  Clock,
  HeartPulse,
  BriefcaseBusiness,
} from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "Segurança do Trabalho",
    description:
      "Soluções para prevenção de riscos, proteção dos trabalhadores e atendimento às normas regulamentadoras.",
  },
  {
    icon: Stethoscope,
    title: "Saúde Ocupacional",
    description:
      "Acompanhamento da saúde dos colaboradores e apoio à gestão ocupacional das empresas.",
  },
  {
    icon: ClipboardCheck,
    title: "Gestão de Documentos",
    description:
      "Organização, controle e acompanhamento dos documentos relacionados à saúde e segurança.",
  },
  {
    icon: HeartPulse,
    title: "Medicina Ocupacional",
    description:
      "Apoio aos processos de saúde ocupacional, exames e acompanhamento dos colaboradores.",
  },
  {
    icon: FileText,
    title: "Programas e Laudos",
    description:
      "Suporte na elaboração e gestão de documentos técnicos e programas ocupacionais.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Gestão Empresarial",
    description:
      "Apoio às empresas na organização das rotinas e responsabilidades de SST.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="bg-[#104d31] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-xs">
          <span>Segurança, saúde e cuidado com pessoas.</span>
          <span className="flex items-center gap-2">
            <Phone size={13} />
            Atendimento empresarial
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0d562b] text-white">
              <ShieldCheck size={29} />
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-tight text-[#104d31]">
                ESPAÇO
              </div>
              <div className="text-[10px] font-semibold tracking-[2px] text-slate-500">
                SEGURANÇA DO TRABALHO
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            <a href="#inicio" className="hover:text-green-700">Início</a>
            <a href="#sobre" className="hover:text-green-700">Sobre</a>
            <a href="#servicos" className="hover:text-green-700">Serviços</a>
            <a href="#empresas" className="hover:text-green-700">Empresas</a>
            <a href="#contato" className="hover:text-green-700">Contato</a>
          </nav>

          <div className="hidden lg:block">
            <a
              href="/login"
              className="flex items-center gap-2 rounded-lg bg-[#0d562b] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176c3b]"
            >
              <LockKeyhole size={16} />
              Área do Cliente
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border p-2 lg:hidden"
            aria-label="Abrir menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t bg-white px-6 py-5 text-sm font-semibold lg:hidden">
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
            <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
            <a href="#empresas" onClick={() => setMenuOpen(false)}>Empresas</a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
            <a href="/login" className="text-green-800">Área do Cliente</a>
          </nav>
        )}
      </header>

      <section
        id="inicio"
        className="relative overflow-hidden bg-[#f2f7f3]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#176c3b]">
              <ShieldCheck size={16} />
              Cuidado e prevenção para sua empresa
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-[#153d2a] md:text-6xl">
              Segurança no trabalho.
              <span className="block text-[#20854b]">
                Cuidado com pessoas.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Soluções em Segurança e Saúde do Trabalho para empresas que
              valorizam seus colaboradores, a prevenção e a gestão responsável.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contato"
                className="flex items-center gap-2 rounded-lg bg-[#0d562b] px-7 py-4 font-bold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1"
              >
                Fale com nossa equipe
                <ArrowRight size={18} />
              </a>
              <a
                href="#servicos"
                className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-7 py-4 font-bold text-[#17472d] transition hover:border-green-700"
              >
                Conheça os serviços
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[35px] bg-green-200/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] bg-[#164d32] p-8 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <ShieldCheck size={42} />
                <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold">
                  ESPAÇO SST
                </span>
              </div
