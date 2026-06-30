import { useState, useRef } from "react";
import {
  Search, MapPin, Star, Shield, MessageCircle, Calendar,
  CreditCard, Bell, ChevronRight, CheckCircle, Users,
  Wrench, Zap, Home, Scissors, Truck, Camera,
  BookOpen, Heart, Menu, X, ArrowRight, Award, Clock,
  ThumbsUp, AlertTriangle, Phone, Mail,
  Lock, FileCheck, BadgeCheck, Paintbrush, TreePine,
  Package, ChefHat, Laptop, Dumbbell, Baby, Car,
  DollarSign, BarChart2, HelpCircle, FileText,
  Eye, EyeOff, Upload, ChevronDown, Tag, Building2, User
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

const CATEGORIES = [
  { icon: Home, label: "Reformas & Construção", count: 1840 },
  { icon: Zap, label: "Elétrica", count: 962 },
  { icon: Wrench, label: "Hidráulica", count: 754 },
  { icon: Paintbrush, label: "Pintura", count: 631 },
  { icon: Scissors, label: "Beleza & Estética", count: 1210 },
  { icon: Laptop, label: "Tecnologia", count: 889 },
  { icon: ChefHat, label: "Gastronomia", count: 445 },
  { icon: Truck, label: "Mudanças & Frete", count: 378 },
  { icon: TreePine, label: "Jardinagem", count: 293 },
  { icon: Camera, label: "Fotografia", count: 517 },
  { icon: Dumbbell, label: "Personal Trainer", count: 682 },
  { icon: Baby, label: "Cuidados Infantis", count: 329 },
  { icon: Car, label: "Mecânica", count: 411 },
  { icon: BookOpen, label: "Aulas Particulares", count: 903 },
  { icon: Package, label: "Montagem", count: 256 },
  { icon: Heart, label: "Cuidados com Idosos", count: 198 },
];

const PROVIDERS = [
  {
    name: "Carlos Ferreira",
    role: "Eletricista Residencial",
    city: "São Paulo, SP",
    rating: 4.9,
    reviews: 214,
    jobs: 312,
    verified: true,
    cnpj: false,
    tags: ["instalação elétrica", "quadro de luz", "tomadas"],
    img: "photo-1507003211169-0a1dd7228f2d",
    since: "2021",
  },
  {
    name: "Mariana Costa",
    role: "Cabeleireira & Colorista",
    city: "Rio de Janeiro, RJ",
    rating: 5.0,
    reviews: 378,
    jobs: 520,
    verified: true,
    cnpj: true,
    tags: ["corte feminino", "coloração", "escova progressiva"],
    img: "photo-1494790108377-be9c29b29330",
    since: "2020",
  },
  {
    name: "Rafael Oliveira",
    role: "Desenvolvedor Freelancer",
    city: "Curitiba, PR",
    rating: 4.8,
    reviews: 96,
    jobs: 143,
    verified: true,
    cnpj: false,
    tags: ["React", "Node.js", "design de sites"],
    img: "photo-1500648767791-00dcc994a43e",
    since: "2022",
  },
  {
    name: "Ana Paula Mendes",
    role: "Personal Trainer",
    city: "Belo Horizonte, MG",
    rating: 4.9,
    reviews: 187,
    jobs: 260,
    verified: true,
    cnpj: false,
    tags: ["musculação", "emagrecimento", "funcional"],
    img: "photo-1580489944761-15a19d654956",
    since: "2021",
  },
];

const TESTIMONIALS = [
  {
    text: "Encontrei um eletricista de qualidade em menos de 10 minutos. Tudo dentro da plataforma, do orçamento ao pagamento. Recomendo muito!",
    name: "Juliana Ramos",
    city: "São Paulo, SP",
    service: "Elétrica",
    rating: 5,
    img: "photo-1438761681033-6461ffad8d80",
  },
  {
    text: "Como prestador, minha agenda ficou muito mais organizada. Os clientes chegam qualificados e o sistema de avaliação me ajudou a crescer.",
    name: "Pedro Alves",
    city: "Recife, PE",
    service: "Hidráulica",
    rating: 5,
    img: "photo-1472099645785-5658abf4ff4e",
  },
  {
    text: "O chat integrado e o histórico de serviços fazem toda diferença. Nunca mais perdi um contrato por falta de comunicação.",
    name: "Fernanda Lima",
    city: "Porto Alegre, RS",
    service: "Design de Interiores",
    rating: 5,
    img: "photo-1544005313-94ddf0286df2",
  },
];

const FEATURES = [
  { icon: Users, label: "Cadastro e Perfis", desc: "Crie sua conta como cliente ou prestador com verificação completa de identidade." },
  { icon: Shield, label: "Verificação de Identidade", desc: "CPF, CNPJ e documentos verificados para garantir segurança em cada negócio." },
  { icon: FileCheck, label: "Certificação de Documentos", desc: "Prestadores podem exibir certificados profissionais validados pela plataforma." },
  { icon: Search, label: "Busca Filtrada", desc: "Encontre profissionais por categoria, localização, preço, avaliação e muito mais." },
  { icon: Calendar, label: "Agendamento Online", desc: "Marque serviços de forma prática com a agenda integrada do prestador." },
  { icon: DollarSign, label: "Envio de Orçamentos", desc: "Receba e compare múltiplos orçamentos antes de contratar." },
  { icon: CreditCard, label: "Pagamento Online", desc: "Pague com segurança pelo app com proteção ao consumidor embutida." },
  { icon: MessageCircle, label: "Chat Interno", desc: "Comunique-se diretamente com o prestador dentro da plataforma." },
  { icon: Bell, label: "Notificações por Email", desc: "Alertas automáticos sobre agendamentos, mensagens e atualizações." },
  { icon: Star, label: "Sistema de Avaliação", desc: "Avalie e leia avaliações reais para contratar com confiança." },
  { icon: AlertTriangle, label: "Sistema de Denúncia", desc: "Reporte comportamentos inadequados com investigação garantida." },
  { icon: Clock, label: "Histórico de Solicitações", desc: "Acompanhe todos os seus serviços contratados e prestados." },
];

// ─── Field helpers ───────────────────────────────────────────────────────────

function Field({
  label, type = "text", placeholder, value, onChange, hint, required,
}: {
  label: string; type?: string; placeholder?: string;
  value: string; onChange: (v: string) => void; hint?: string; required?: boolean;
}) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-foreground">
        {label}{required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <div className="relative">
        <input
          type={isPass ? (show ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-secondary border border-border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all pr-10"
        />
        {isPass && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function SelectField({
  label, options, value, onChange, required,
}: {
  label: string; options: { value: string; label: string }[];
  value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-foreground">
        {label}{required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-secondary border border-border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary appearance-none pr-8 transition-all"
        >
          <option value="">Selecione...</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  );
}

function OtpInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const handleKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[i] && i > 0) refs.current[i - 1]?.focus();
  };
  const handleChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...value];
    next[i] = v;
    onChange(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };
  return (
    <div className="flex gap-2 justify-center">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e)}
          className="w-11 h-12 text-center text-lg font-bold bg-secondary border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
        />
      ))}
    </div>
  );
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1 rounded-full transition-all duration-300 ${
            i < current ? "bg-primary" : i === current - 1 ? "bg-primary w-6" : "bg-border w-3"
          } ${i < current - 1 ? "w-3" : ""}`}
          style={{ width: i === current - 1 ? 24 : 12 }}
        />
      ))}
    </div>
  );
}

// ─── Client Registration Modal ───────────────────────────────────────────────

function ClientModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", terms: false });
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [emailOtp, setEmailOtp] = useState(["", "", "", "", "", ""]);
  const set = (k: keyof typeof form) => (v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const reset = () => { setStep(1); setForm({ name: "", email: "", phone: "", password: "", confirm: "", terms: false }); setOtp(Array(6).fill("")); setEmailOtp(Array(6).fill("")); };
  const close = () => { reset(); onClose(); };

  const titles = ["Crie sua conta", "Verifique seu email", "Verifique seu telefone", "Tudo pronto!"];
  const subtitles = [
    "Preencha seus dados para começar a contratar serviços.",
    `Enviamos um código de 6 dígitos para ${form.email || "seu email"}.`,
    `Enviamos um SMS para ${form.phone || "seu telefone"}.`,
    "Sua conta foi criada e verificada com sucesso.",
  ];

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">

          {/* Header */}
          <div className="flex items-start justify-between p-6 pb-0">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <User size={16} className="text-blue-600" />
                </div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Cliente</span>
              </div>
              <Dialog.Title style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black uppercase">
                {titles[step - 1]}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mt-1">
                {subtitles[step - 1]}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground transition-colors">
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <div className="px-6 pt-4 pb-1">
            <div className="flex items-center justify-between">
              <StepIndicator current={step} total={4} />
              <span className="text-xs text-muted-foreground">{step} de 4</span>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Step 1 */}
            {step === 1 && (
              <>
                <Field label="Nome completo" placeholder="João da Silva" value={form.name} onChange={set("name")} required />
                <Field label="Email" type="email" placeholder="joao@email.com" value={form.email} onChange={set("email")} required />
                <Field label="Telefone" type="tel" placeholder="(11) 99999-9999" value={form.phone} onChange={set("phone")} required hint="Usado para verificação por SMS." />
                <Field label="Senha" type="password" placeholder="Mínimo 8 caracteres" value={form.password} onChange={set("password")} required />
                <Field label="Confirmar senha" type="password" placeholder="Repita sua senha" value={form.confirm} onChange={set("confirm")} required />
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(e) => set("terms")(e.target.checked)}
                    className="mt-0.5 accent-primary"
                  />
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    Li e aceito os{" "}
                    <a href="#" className="text-primary hover:underline">Termos de Uso</a> e a{" "}
                    <a href="#" className="text-primary hover:underline">Política de Privacidade</a> do ServiçoJá.
                  </span>
                </label>
                <button
                  onClick={() => setStep(2)}
                  disabled={!form.name || !form.email || !form.password || !form.terms}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Continuar
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Já tem conta?{" "}
                  <button className="text-primary font-semibold hover:underline">Entrar</button>
                </p>
              </>
            )}

            {/* Step 2 — Email verification */}
            {step === 2 && (
              <>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
                  <Mail size={18} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Acesse seu email <strong>{form.email}</strong> e insira o código de verificação abaixo.
                  </p>
                </div>
                <div className="py-2">
                  <p className="text-xs text-center text-muted-foreground mb-4">Código de 6 dígitos</p>
                  <OtpInput value={emailOtp} onChange={setEmailOtp} />
                </div>
                <button className="text-xs text-center w-full text-muted-foreground hover:text-primary transition-colors">
                  Não recebeu? <span className="font-semibold text-primary">Reenviar código</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={emailOtp.some((d) => !d)}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Verificar email
                </button>
                <button onClick={() => setStep(1)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ← Voltar
                </button>
              </>
            )}

            {/* Step 3 — Phone verification */}
            {step === 3 && (
              <>
                <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex gap-3">
                  <Phone size={18} className="text-green-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-green-700 leading-relaxed">
                    Enviamos um SMS para <strong>{form.phone}</strong>. Insira o código abaixo.
                  </p>
                </div>
                <div className="py-2">
                  <p className="text-xs text-center text-muted-foreground mb-4">Código de 6 dígitos</p>
                  <OtpInput value={otp} onChange={setOtp} />
                </div>
                <button className="text-xs text-center w-full text-muted-foreground hover:text-primary transition-colors">
                  Não recebeu? <span className="font-semibold text-primary">Reenviar SMS</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  disabled={otp.some((d) => !d)}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Verificar telefone
                </button>
                <button onClick={() => setStep(2)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ← Voltar
                </button>
              </>
            )}

            {/* Step 4 — Success */}
            {step === 4 && (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black uppercase mb-2">
                  Bem-vindo, {form.name.split(" ")[0]}!
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Sua conta foi criada e verificada. Você já pode buscar e contratar serviços na plataforma.
                </p>
                <button
                  onClick={close}
                  className="w-full bg-primary hover:bg-[#C73516] text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Começar a explorar
                </button>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// ─── Provider Registration Modal ─────────────────────────────────────────────

const PROVIDER_CATEGORIES = [
  "Reformas & Construção", "Elétrica", "Hidráulica", "Pintura",
  "Beleza & Estética", "Tecnologia", "Gastronomia", "Mudanças & Frete",
  "Jardinagem", "Fotografia", "Personal Trainer", "Cuidados Infantis",
  "Mecânica", "Aulas Particulares", "Montagem", "Cuidados com Idosos",
];

function ProviderModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [docType, setDocType] = useState<"cpf" | "cnpj">("cpf");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [emailOtp, setEmailOtp] = useState(["", "", "", "", "", ""]);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirm: "",
    docNumber: "", bio: "", city: "", terms: false,
    certFile: "",
  });
  const set = (k: keyof typeof form) => (v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const toggleCat = (cat: string) =>
    setSelectedCats((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t) && tags.length < 10) { setTags((p) => [...p, t]); setTagInput(""); }
  };

  const reset = () => {
    setStep(1); setDocType("cpf"); setSelectedCats([]); setTagInput(""); setTags([]);
    setOtp(Array(6).fill("")); setEmailOtp(Array(6).fill(""));
    setForm({ name: "", email: "", phone: "", password: "", confirm: "", docNumber: "", bio: "", city: "", terms: false, certFile: "" });
  };
  const close = () => { reset(); onClose(); };

  const TOTAL_STEPS = 5;
  const titles = ["Crie seu perfil", "Verificação de identidade", "Sua área de atuação", "Verifique seu email", "Tudo pronto!"];
  const subtitles = [
    "Dados básicos para criar seu perfil de prestador.",
    "Precisamos verificar seu CPF ou CNPJ para ativar sua conta.",
    "Escolha suas especialidades e adicione palavras-chave.",
    `Confirme o código enviado para ${form.email || "seu email"}.`,
    "Seu perfil está criado e em análise.",
  ];

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">

          {/* Header */}
          <div className="flex items-start justify-between p-6 pb-0">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Wrench size={16} className="text-primary" />
                </div>
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">Prestador</span>
              </div>
              <Dialog.Title style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black uppercase">
                {titles[step - 1]}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mt-1">
                {subtitles[step - 1]}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground transition-colors">
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <div className="px-6 pt-4 pb-1">
            <div className="flex items-center justify-between">
              <StepIndicator current={step} total={TOTAL_STEPS} />
              <span className="text-xs text-muted-foreground">{step} de {TOTAL_STEPS}</span>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Step 1 — Basic info */}
            {step === 1 && (
              <>
                <Field label="Nome completo" placeholder="Maria Oliveira" value={form.name} onChange={set("name")} required />
                <Field label="Email profissional" type="email" placeholder="maria@servicos.com" value={form.email} onChange={set("email")} required />
                <Field label="Telefone / WhatsApp" type="tel" placeholder="(11) 99999-9999" value={form.phone} onChange={set("phone")} required />
                <SelectField
                  label="Cidade de atuação"
                  value={form.city}
                  onChange={set("city")}
                  options={[
                    { value: "sp", label: "São Paulo, SP" },
                    { value: "rj", label: "Rio de Janeiro, RJ" },
                    { value: "bh", label: "Belo Horizonte, MG" },
                    { value: "cwb", label: "Curitiba, PR" },
                    { value: "poa", label: "Porto Alegre, RS" },
                    { value: "rec", label: "Recife, PE" },
                    { value: "ssa", label: "Salvador, BA" },
                    { value: "for", label: "Fortaleza, CE" },
                    { value: "other", label: "Outra cidade" },
                  ]}
                  required
                />
                <Field label="Senha" type="password" placeholder="Mínimo 8 caracteres" value={form.password} onChange={set("password")} required />
                <Field label="Confirmar senha" type="password" placeholder="Repita sua senha" value={form.confirm} onChange={set("confirm")} required />
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" checked={form.terms} onChange={(e) => set("terms")(e.target.checked)} className="mt-0.5 accent-primary" />
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    Li e aceito os <a href="#" className="text-primary hover:underline">Termos</a> e a{" "}
                    <a href="#" className="text-primary hover:underline">Política de Privacidade</a>. Confirmo que as informações são verdadeiras.
                  </span>
                </label>
                <button
                  onClick={() => setStep(2)}
                  disabled={!form.name || !form.email || !form.password || !form.city || !form.terms}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Continuar
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Já tem conta? <button className="text-primary font-semibold hover:underline">Entrar</button>
                </p>
              </>
            )}

            {/* Step 2 — Identity */}
            {step === 2 && (
              <>
                <div className="bg-[#F5B800]/10 border border-[#F5B800]/30 rounded-xl p-4 flex gap-3">
                  <Shield size={18} className="text-[#A07A00] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#7A5C00] leading-relaxed">
                    A verificação de identidade é obrigatória para garantir a segurança de todos os usuários da plataforma.
                  </p>
                </div>

                {/* CPF / CNPJ toggle */}
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-2">
                    Tipo de documento <span className="text-primary">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["cpf", "cnpj"] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setDocType(type)}
                        className={`flex items-center gap-2 border rounded-xl p-3 text-sm font-semibold transition-all ${
                          docType === type
                            ? "bg-primary/10 border-primary text-primary"
                            : "border-border text-muted-foreground hover:border-foreground/30"
                        }`}
                      >
                        {type === "cpf" ? <User size={15} /> : <Building2 size={15} />}
                        {type === "cpf" ? "CPF — Pessoa Física" : "CNPJ — Pessoa Jurídica"}
                      </button>
                    ))}
                  </div>
                </div>

                <Field
                  label={docType === "cpf" ? "CPF" : "CNPJ"}
                  placeholder={docType === "cpf" ? "000.000.000-00" : "00.000.000/0000-00"}
                  value={form.docNumber}
                  onChange={set("docNumber")}
                  required
                  hint={`Seu ${docType.toUpperCase()} será verificado com segurança. Não compartilhamos seus dados.`}
                />

                {/* Document upload */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-foreground">
                    Documento de identidade <span className="text-primary">*</span>
                  </label>
                  <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl p-6 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Upload size={22} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground text-center">
                      {form.certFile || "Arraste ou clique para enviar RG ou CNH"}
                    </span>
                    <span className="text-xs text-muted-foreground">PDF, JPG ou PNG — até 5MB</span>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => set("certFile")(e.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>

                {/* Optional certificates */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-foreground">
                    Certificados profissionais <span className="text-muted-foreground font-normal">(opcional)</span>
                  </label>
                  <label className="flex items-center gap-3 border border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-all">
                    <FileCheck size={18} className="text-muted-foreground shrink-0" />
                    <span className="text-sm text-muted-foreground">Adicionar diplomas ou certificações</span>
                    <input type="file" className="hidden" multiple accept=".pdf,.jpg,.jpeg,.png" />
                  </label>
                  <p className="text-xs text-muted-foreground">Ex.: CREA, CRO, certificados técnicos, diplomas.</p>
                </div>

                <button
                  onClick={() => setStep(3)}
                  disabled={!form.docNumber}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Continuar
                </button>
                <button onClick={() => setStep(1)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ← Voltar
                </button>
              </>
            )}

            {/* Step 3 — Categories & tags */}
            {step === 3 && (
              <>
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-2">
                    Categorias de atuação <span className="text-primary">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mb-3">Selecione até 4 categorias que descrevem seus serviços.</p>
                  <div className="grid grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                    {PROVIDER_CATEGORIES.map((cat) => {
                      const active = selectedCats.includes(cat);
                      const maxed = selectedCats.length >= 4 && !active;
                      return (
                        <button
                          key={cat}
                          onClick={() => !maxed && toggleCat(cat)}
                          className={`flex items-center gap-2 text-left text-xs p-2.5 rounded-xl border transition-all ${
                            active
                              ? "bg-primary/10 border-primary text-primary font-semibold"
                              : maxed
                              ? "border-border text-muted-foreground/50 cursor-not-allowed"
                              : "border-border text-foreground hover:border-primary/40"
                          }`}
                        >
                          {active && <CheckCircle size={12} className="shrink-0" />}
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1">
                    Palavras-chave <span className="text-muted-foreground font-normal">(até 10)</span>
                  </label>
                  <p className="text-xs text-muted-foreground mb-2">Ajuda clientes a encontrarem você nas buscas.</p>
                  <div className="flex gap-2">
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                      placeholder="Ex.: instalação de tomada"
                      className="flex-1 bg-secondary border border-border rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                    <button
                      onClick={addTag}
                      disabled={!tagInput.trim() || tags.length >= 10}
                      className="bg-primary/10 hover:bg-primary/20 text-primary font-bold px-3 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Tag size={15} />
                    </button>
                  </div>
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 bg-secondary text-xs font-medium px-2.5 py-1 rounded-full">
                          {tag}
                          <button onClick={() => setTags((p) => p.filter((t) => t !== tag))} className="text-muted-foreground hover:text-foreground">
                            <X size={11} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bio */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-foreground">
                    Bio profissional <span className="text-muted-foreground font-normal">(opcional)</span>
                  </label>
                  <textarea
                    value={form.bio}
                    onChange={(e) => set("bio")(e.target.value)}
                    placeholder="Conte um pouco sobre sua experiência, diferenciais e o que você oferece..."
                    rows={3}
                    className="bg-secondary border border-border rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none transition-all"
                    maxLength={300}
                  />
                  <p className="text-xs text-muted-foreground text-right">{form.bio.length}/300</p>
                </div>

                <button
                  onClick={() => setStep(4)}
                  disabled={selectedCats.length === 0}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Continuar
                </button>
                <button onClick={() => setStep(2)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ← Voltar
                </button>
              </>
            )}

            {/* Step 4 — Email verification */}
            {step === 4 && (
              <>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
                  <Mail size={18} className="text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Enviamos um código de verificação para <strong>{form.email}</strong>.
                  </p>
                </div>
                <div className="py-2">
                  <p className="text-xs text-center text-muted-foreground mb-4">Código de 6 dígitos</p>
                  <OtpInput value={emailOtp} onChange={setEmailOtp} />
                </div>
                <button className="text-xs text-center w-full text-muted-foreground hover:text-primary transition-colors">
                  Não recebeu? <span className="font-semibold text-primary">Reenviar código</span>
                </button>
                <button
                  onClick={() => setStep(5)}
                  disabled={emailOtp.some((d) => !d)}
                  className="w-full bg-primary hover:bg-[#C73516] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Verificar e finalizar cadastro
                </button>
                <button onClick={() => setStep(3)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ← Voltar
                </button>
              </>
            )}

            {/* Step 5 — Success */}
            {step === 5 && (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-[#F5B800]/15 flex items-center justify-center mx-auto mb-4">
                  <Award size={32} className="text-[#A07A00]" />
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black uppercase mb-2">
                  Perfil criado!
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Seu cadastro foi enviado para análise. Verificamos os documentos em até <strong>24 horas</strong>. Você receberá um email quando seu perfil for aprovado.
                </p>
                <div className="bg-secondary rounded-xl p-4 text-left space-y-2 mb-6">
                  {[
                    { icon: CheckCircle, text: "Dados cadastrais registrados", done: true },
                    { icon: CheckCircle, text: "Email verificado", done: true },
                    { icon: Clock, text: "Verificação de identidade — em análise", done: false },
                    { icon: Clock, text: "Perfil público ativado — aguardando aprovação", done: false },
                  ].map(({ icon: Icon, text, done }) => (
                    <div key={text} className="flex items-center gap-2 text-xs">
                      <Icon size={14} className={done ? "text-green-500" : "text-[#F5B800]"} />
                      <span className={done ? "text-foreground" : "text-muted-foreground"}>{text}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={close}
                  className="w-full bg-primary hover:bg-[#C73516] text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Ir para o painel
                </button>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// ─── Existing helpers ─────────────────────────────────────────────────────────

function StarRow({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(count) ? "fill-[#F5B800] text-[#F5B800]" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

function Badge({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "gold" | "blue" | "green" }) {
  const styles = {
    default: "bg-secondary text-secondary-foreground",
    gold: "bg-[#F5B800]/15 text-[#A07A00]",
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"cliente" | "prestador">("cliente");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [providerModalOpen, setProviderModalOpen] = useState(false);

  const clientSteps = [
    { step: "01", title: "Crie sua conta", desc: "Cadastre-se com email, verifique seu número e complete seu perfil em minutos.", icon: Users },
    { step: "02", title: "Busque o serviço", desc: "Use filtros por categoria, localização, preço e disponibilidade para encontrar o profissional ideal.", icon: Search },
    { step: "03", title: "Peça orçamentos", desc: "Envie sua solicitação e receba orçamentos de diferentes prestadores para comparar.", icon: DollarSign },
    { step: "04", title: "Agende e pague", desc: "Confirme o agendamento, converse pelo chat e pague com segurança online.", icon: CreditCard },
  ];

  const providerSteps = [
    { step: "01", title: "Crie seu perfil", desc: "Cadastre-se como prestador, informe seu CPF ou CNPJ e aguarde a verificação de identidade.", icon: BadgeCheck },
    { step: "02", title: "Configure seu portfólio", desc: "Adicione suas especialidades, certificados, fotos e defina palavras-chave que descrevem seus serviços.", icon: FileCheck },
    { step: "03", title: "Receba solicitações", desc: "Clientes te encontram pela busca filtrada. Receba notificações e envie orçamentos personalizados.", icon: Bell },
    { step: "04", title: "Preste e cresça", desc: "Realize o serviço, receba avaliações e construa sua reputação para atrair ainda mais clientes.", icon: BarChart2 },
  ];

  const steps = activeTab === "cliente" ? clientSteps : providerSteps;

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#0F1623] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Wrench size={16} className="text-white" />
              </div>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black tracking-tight">
                ServiçoJá
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
              <a href="#como-funciona" className="hover:text-white transition-colors">Como funciona</a>
              <a href="#categorias" className="hover:text-white transition-colors">Categorias</a>
              <a href="#prestadores" className="hover:text-white transition-colors">Prestadores</a>
              <a href="#seguranca" className="hover:text-white transition-colors">Segurança</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button className="text-sm text-white/80 hover:text-white transition-colors px-3 py-1.5">
                Entrar
              </button>
              <button
                onClick={() => setClientModalOpen(true)}
                className="bg-primary hover:bg-[#C73516] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Cadastrar-se
              </button>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-1"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#1C2333] px-4 py-4 space-y-3 border-t border-white/10">
            {["Como funciona", "Categorias", "Prestadores", "Segurança"].map((item) => (
              <a key={item} href="#" className="block text-sm text-white/80 hover:text-white py-1.5">
                {item}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <button className="flex-1 text-sm text-white border border-white/30 rounded-lg py-2">Entrar</button>
              <button
                onClick={() => { setMobileOpen(false); setClientModalOpen(true); }}
                className="flex-1 text-sm bg-primary text-white font-semibold rounded-lg py-2"
              >
                Cadastrar-se
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="bg-[#0F1623] text-white pt-16 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#F5B800]/8 blur-3xl -translate-x-1/3 translate-y-1/4" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              +18.500 prestadores verificados no Brasil
            </div>

            <h1
              style={{ fontFamily: "'Barlow Condensed', sans-serif", lineHeight: 0.95 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-6"
            >
              O serviço que<br />
              <span className="text-primary">você precisa,</span><br />
              perto de você.
            </h1>

            <p className="text-white/60 text-lg sm:text-xl mb-10 max-w-xl leading-relaxed">
              Conectamos você aos melhores profissionais da sua região — de eletricistas a designers, com agendamento, chat e pagamento em um só lugar.
            </p>

            {/* SEARCH BAR */}
            <div className="bg-white rounded-2xl p-2 shadow-2xl flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="flex items-center gap-3 flex-1 px-3 py-2">
                <Search size={18} className="text-muted-foreground shrink-0" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Qual serviço você precisa?"
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none"
                />
              </div>
              <div className="w-px bg-border hidden sm:block self-stretch" />
              <div className="flex items-center gap-3 flex-1 px-3 py-2">
                <MapPin size={18} className="text-muted-foreground shrink-0" />
                <input
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Sua cidade ou bairro"
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none"
                />
              </div>
              <button className="bg-primary hover:bg-[#C73516] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors flex items-center gap-2 justify-center shrink-0">
                <Search size={16} />
                Buscar
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              {["Eletricista", "Pintor", "Personal Trainer", "Designer", "Encanador"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="text-xs text-white/60 hover:text-white border border-white/20 hover:border-white/40 px-3 py-1.5 rounded-full transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: "18.5K+", label: "Prestadores verificados" },
              { value: "16", label: "Categorias de serviço" },
              { value: "94K+", label: "Serviços realizados" },
              { value: "4.8", label: "Avaliação média", icon: <Star size={14} className="fill-[#F5B800] text-[#F5B800]" /> },
            ].map(({ value, label, icon }) => (
              <div key={label} className="bg-white/8 border border-white/10 rounded-xl px-4 py-4">
                <div className="flex items-center gap-1.5">
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-3xl font-black text-white">
                    {value}
                  </span>
                  {icon}
                </div>
                <p className="text-white/50 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Plataforma</p>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase">
              Como funciona
            </h2>
          </div>

          {/* TABS */}
          <div className="flex justify-center mb-10">
            <div className="bg-secondary rounded-xl p-1 flex gap-1">
              {(["cliente", "prestador"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                    activeTab === tab
                      ? "bg-[#0F1623] text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === "cliente" ? "Sou Cliente" : "Sou Prestador"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ step, title, desc, icon: Icon }, i) => (
              <div key={step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full z-0">
                    <div className="w-full h-px bg-border mx-4" />
                  </div>
                )}
                <div className="bg-card border border-border rounded-2xl p-6 relative z-10 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl font-black text-border">
                      {step}
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => activeTab === "cliente" ? setClientModalOpen(true) : setProviderModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#0F1623] hover:bg-[#1C2333] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              {activeTab === "cliente" ? "Buscar um serviço agora" : "Criar perfil de prestador"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section id="categorias" className="py-20 bg-[#0F1623]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Explore</p>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase text-white">
                Categorias de serviço
              </h2>
            </div>
            <button className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm font-medium transition-colors self-start sm:self-auto">
              Ver todas as categorias <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {CATEGORIES.map(({ icon: Icon, label, count }) => (
              <button
                key={label}
                onClick={() => setActiveCategory(activeCategory === label ? null : label)}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                  activeCategory === label
                    ? "bg-primary border-primary text-white"
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  activeCategory === label ? "bg-white/20" : "bg-white/10"
                }`}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight truncate">{label}</p>
                  <p className={`text-xs mt-0.5 ${activeCategory === label ? "text-white/70" : "text-white/40"}`}>
                    {count.toLocaleString("pt-BR")} profissionais
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRESTADORES EM DESTAQUE */}
      <section id="prestadores" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Profissionais</p>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase">
              Prestadores em destaque
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Profissionais verificados com avaliações excelentes e histórico comprovado.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROVIDERS.map((p) => (
              <div key={p.name} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all group">
                <div className="relative h-44 bg-muted overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${p.img}?w=400&h=200&fit=crop&auto=format`}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {p.verified && (
                    <div className="absolute top-3 right-3 bg-white rounded-full p-1 shadow">
                      <BadgeCheck size={16} className="text-blue-600" />
                    </div>
                  )}
                  {p.cnpj && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="gold">
                        <Award size={10} /> CNPJ
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="font-bold text-sm">{p.name}</h3>
                      <p className="text-muted-foreground text-xs">{p.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 my-2">
                    <StarRow count={p.rating} size={12} />
                    <span className="text-xs font-semibold">{p.rating}</span>
                    <span className="text-xs text-muted-foreground">({p.reviews})</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                    <MapPin size={11} />
                    {p.city}
                    <span className="mx-1">·</span>
                    <ThumbsUp size={11} />
                    {p.jobs} serviços
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {p.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  <button className="w-full bg-[#0F1623] hover:bg-[#1C2333] text-white text-xs font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5">
                    <MessageCircle size={13} />
                    Ver perfil e contatar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="inline-flex items-center gap-2 border border-border hover:bg-secondary text-foreground font-semibold text-sm px-6 py-3 rounded-xl transition-colors">
              Ver todos os prestadores <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Plataforma completa</p>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase">
              Tudo que você precisa
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              20 funcionalidades desenvolvidas para tornar a contratação de serviços simples, segura e eficiente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1">{label}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEGURANÇA */}
      <section id="seguranca" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Proteção total</p>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase mb-5">
                Segurança em<br />cada etapa
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Construímos uma plataforma onde clientes e prestadores operam com total confiança. Verificações rigorosas, dados criptografados e políticas claras em cada interação.
              </p>

              <div className="space-y-4">
                {[
                  { icon: BadgeCheck, title: "Verificação de identidade", desc: "CPF e CNPJ validados via integração com bases oficiais." },
                  { icon: Lock, title: "Criptografia de dados", desc: "Dados sensíveis protegidos com criptografia AES-256 em trânsito e em repouso." },
                  { icon: FileCheck, title: "Documentos certificados", desc: "Diplomas, registros profissionais e certificados verificados pela equipe ServiçoJá." },
                  { icon: Shield, title: "Pagamento protegido", desc: "Valor retido na plataforma até a confirmação da conclusão do serviço." },
                  { icon: AlertTriangle, title: "Sistema de denúncia", desc: "Reporte qualquer irregularidade. Nossa equipe de segurança age em até 24h." },
                  { icon: FileText, title: "Termos e políticas claros", desc: "Termos de uso e política de privacidade em linguagem acessível e sempre visíveis." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#0F1623] rounded-3xl p-8 text-white">
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-3xl font-black uppercase mb-6">
                  Conformidade<br />& Qualidade
                </h3>

                {[
                  { label: "Tempo de resposta da API", value: "< 200ms", icon: Zap },
                  { label: "Disponibilidade do sistema", value: "99.9%", icon: CheckCircle },
                  { label: "Cobertura de testes", value: "85%+", icon: FileCheck },
                  { label: "Design responsivo", value: "Mobile First", icon: Award },
                  { label: "Cache de dados", value: "Redis integrado", icon: BarChart2 },
                  { label: "Documentação da API", value: "OpenAPI 3.0", icon: BookOpen },
                  { label: "Suporte ao usuário", value: "Chat + Email", icon: HelpCircle },
                  { label: "Versionamento", value: "Semver padrão", icon: FileText },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/10 last:border-0">
                    <div className="flex items-center gap-2 text-sm text-white/70">
                      <Icon size={14} className="text-white/40" />
                      {label}
                    </div>
                    <span
                      style={{ fontFamily: "'DM Mono', monospace" }}
                      className="text-xs font-medium text-[#F5B800] bg-[#F5B800]/10 px-2 py-0.5 rounded"
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-primary/20 -z-10 rotate-6" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-[#F5B800]/20 -z-10 -rotate-6" />
            </div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section className="py-20 bg-[#0F1623]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Depoimentos</p>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl sm:text-5xl font-black uppercase text-white">
              O que dizem sobre nós
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
                <StarRow count={t.rating} size={14} />
                <p className="text-white/80 text-sm leading-relaxed mt-4 mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={`https://images.unsplash.com/photo-${t.img}?w=64&h=64&fit=crop&auto=format`}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.city} · {t.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/10 blur-3xl translate-x-1/3 -translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl sm:text-6xl font-black uppercase text-white mb-5">
            Pronto para começar?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Crie sua conta gratuitamente e encontre o profissional certo para o seu projeto hoje mesmo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setClientModalOpen(true)}
              className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition-colors text-sm flex items-center gap-2 justify-center"
            >
              <Users size={18} />
              Cadastrar como Cliente
            </button>
            <button
              onClick={() => setProviderModalOpen(true)}
              className="bg-white/15 border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/25 transition-colors text-sm flex items-center gap-2 justify-center"
            >
              <Wrench size={18} />
              Cadastrar como Prestador
            </button>
          </div>
        </div>
      </section>

      {/* MODALS */}
      <ClientModal open={clientModalOpen} onClose={() => setClientModalOpen(false)} />
      <ProviderModal open={providerModalOpen} onClose={() => setProviderModalOpen(false)} />

      {/* FOOTER */}
      <footer className="bg-[#080D16] text-white/50 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Wrench size={16} className="text-white" />
                </div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black text-white">
                  ServiçoJá
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs mb-5">
                A maior plataforma de serviços gerais do Brasil. Conectando pessoas e profissionais de forma segura e eficiente.
              </p>
              <div className="flex gap-3">
                {[Phone, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
                    <Icon size={16} className="text-white/60" />
                  </a>
                ))}
              </div>
            </div>

            {[
              {
                title: "Plataforma",
                links: ["Como funciona", "Categorias", "Prestadores", "Preços", "Afiliados"],
              },
              {
                title: "Suporte",
                links: ["Central de Ajuda", "Fale Conosco", "Reportar Problema", "Status do Sistema", "API Docs"],
              },
              {
                title: "Legal",
                links: ["Termos de Uso", "Política de Privacidade", "Cookies", "Segurança", "LGPD"],
              },
            ].map(({ title, links }) => (
              <div key={title}>
                <p className="text-white font-semibold text-sm mb-3">{title}</p>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-xs hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs">© 2025 ServiçoJá. Todos os direitos reservados.</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <Lock size={11} /> Dados protegidos por criptografia
              </span>
              <span className="flex items-center gap-1">
                <Shield size={11} /> Plataforma verificada
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
