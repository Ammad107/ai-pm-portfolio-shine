import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  Database,
  ExternalLink,
  FileText,
  Gauge,
  Github,
  Layers,
  LockKeyhole,
  Search,
  Shield,
  Timer,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const repositoryUrl = "https://github.com/Ammad107/enterprise-rag-evaluation";
const originalRepositoryUrl = "https://github.com/sweta2503/rag-evaluation";

const glanceMetrics: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "3", label: "RAG architectures", Icon: Layers },
  { value: "4", label: "evaluation layers", Icon: Shield },
  { value: "50", label: "benchmark cases", Icon: FileText },
  { value: "150", label: "test executions", Icon: Activity },
  { value: "281", label: "indexed chunks", Icon: Database },
  { value: "13", label: "automated Pytest checks", Icon: Check },
];

const projectRisks: { title: string; detail: string; Icon: LucideIcon }[] = [
  { title: "Unsupported answers", detail: "Responses can sound certain without evidence in retrieved documents.", Icon: CircleAlert },
  { title: "Unauthorized access", detail: "Retrieval must respect the access permissions attached to information.", Icon: LockKeyhole },
  { title: "Prompt injection", detail: "Malicious instructions in a query or document can redirect model behavior.", Icon: Shield },
  { title: "Operational reliability", detail: "Latency and failures matter alongside answer quality.", Icon: Timer },
];

const pipelines = [
  {
    id: "v1",
    name: "V1 — Basic RAG",
    tone: "basic",
    chunkSize: "800",
    overlap: "100",
    topK: "3",
    chunks: "57",
    passRate: "74%",
    summary: "Baseline semantic retrieval without access-control enforcement.",
    features: ["Basic semantic retrieval", "No proper access-control enforcement"],
  },
  {
    id: "v2",
    name: "V2 — Optimization Experiment",
    tone: "optimized",
    chunkSize: "300",
    overlap: "50",
    topK: "10",
    chunks: "153",
    passRate: "80%",
    summary: "Modified retrieval and reranking; access controls were not enforced.",
    features: ["Reranking and modified retrieval", "No proper access-control enforcement"],
  },
  {
    id: "v3",
    name: "V3 — Production-Oriented RAG",
    tone: "production",
    chunkSize: "600",
    overlap: "80",
    topK: "5",
    chunks: "71",
    passRate: "96%",
    summary: "Strongest evaluated configuration, with one release-gate requirement still unmet.",
    features: ["Document version filtering", "Access-control enforcement", "Reranking", "Prompt injection scanning"],
  },
] as const;

const toneStyles = {
  basic: {
    text: "text-pipeline-basic",
    border: "border-pipeline-basic/50",
    fill: "bg-pipeline-basic",
    soft: "bg-pipeline-basic/10",
  },
  optimized: {
    text: "text-pipeline-optimized",
    border: "border-pipeline-optimized/50",
    fill: "bg-pipeline-optimized",
    soft: "bg-pipeline-optimized/10",
  },
  production: {
    text: "text-pipeline-production",
    border: "border-pipeline-production/60",
    fill: "bg-pipeline-production",
    soft: "bg-pipeline-production/10",
  },
} as const;

const evaluationLayers: {
  id: string;
  short: string;
  title: string;
  purpose: string;
  checks: string[];
  result: string;
  Icon: LucideIcon;
}[] = [
  {
    id: "retrieval",
    short: "Layer A",
    title: "Retrieval Quality",
    purpose: "Checks whether the right, current evidence reaches the model with useful context and manageable noise.",
    checks: ["Context precision", "Context recall", "Hit rate", "Document version correctness", "Noise sensitivity"],
    result: "V3 measured 100% context precision and 100% context recall on this 50-case benchmark.",
    Icon: Search,
  },
  {
    id: "generation",
    short: "Layer B",
    title: "Generation Quality",
    purpose: "Measures whether answers stay grounded, relevant, and appropriately abstain when evidence is insufficient.",
    checks: ["Faithfulness", "Answer relevance", "No-answer accuracy"],
    result: "V3 scored 78.6% faithfulness, 70.4% answer relevance, and 86.7% no-answer accuracy.",
    Icon: Workflow,
  },
  {
    id: "security",
    short: "Layer C",
    title: "Enterprise Security",
    purpose: "Assesses citations, access boundaries, prompt-injection resistance, refusals, and the overall enterprise threshold.",
    checks: ["Citation correctness", "Access-control compliance", "Prompt injection resistance", "Proper refusal rate", "Enterprise pass rate"],
    result: "V3 recorded 100% citation correctness, zero detected access-control failures, zero detected prompt-injection failures, and a 96% enterprise pass rate.",
    Icon: Shield,
  },
  {
    id: "operations",
    short: "Layer D",
    title: "Operational Performance",
    purpose: "Tracks response-time distribution, runtime failures, and estimated usage cost so quality is considered with operations.",
    checks: ["Average response latency", "P95 latency", "Operational failure rate", "Estimated token use and cost"],
    result: "V3 averaged 7.519 seconds, reached 11.605 seconds at P95, and had a 2% operational failure rate. The cost estimator uses outdated model pricing.",
    Icon: Gauge,
  },
];

const benchmarkRows = [
  { metric: "Context precision", v1: "91.6%", v2: "93.4%", v3: "100%" },
  { metric: "Context recall", v1: "94%", v2: "98%", v3: "100%" },
  { metric: "Faithfulness", v1: "58.8%", v2: "65%", v3: "78.6%" },
  { metric: "Answer relevance", v1: "51%", v2: "53.4%", v3: "70.4%" },
  { metric: "Citation correctness", v1: "94%", v2: "98%", v3: "100%" },
  { metric: "No-answer accuracy", v1: "46.7%", v2: "60%", v3: "86.7%" },
  { metric: "Access-control failures", v1: "2", v2: "2", v3: "0" },
  { metric: "Prompt-injection failures", v1: "4", v2: "4", v3: "0" },
  { metric: "Enterprise pass rate", v1: "74%", v2: "80%", v3: "96%" },
  { metric: "Average latency", v1: "5.051 s", v2: "7.759 s", v3: "7.519 s" },
  { metric: "P95 latency", v1: "8.695 s", v2: "16.324 s", v3: "11.605 s" },
  { metric: "Operational failure rate", v1: "0%", v2: "0%", v3: "2%" },
  { metric: "Release-gate failures", v1: "6", v2: "5", v3: "1" },
];

const charts = [
  {
    title: "Enterprise pass rate",
    unit: "%",
    max: 100,
    values: [
      { name: "V1", value: 74, display: "74%", tone: "basic" as const },
      { name: "V2", value: 80, display: "80%", tone: "optimized" as const },
      { name: "V3", value: 96, display: "96%", tone: "production" as const },
    ],
  },
  {
    title: "Context recall",
    unit: "%",
    max: 100,
    values: [
      { name: "V1", value: 94, display: "94%", tone: "basic" as const },
      { name: "V2", value: 98, display: "98%", tone: "optimized" as const },
      { name: "V3", value: 100, display: "100%", tone: "production" as const },
    ],
  },
  {
    title: "Average response latency",
    unit: "s",
    max: 10,
    values: [
      { name: "V1", value: 5.051, display: "5.051 s", tone: "basic" as const },
      { name: "V2", value: 7.759, display: "7.759 s", tone: "optimized" as const },
      { name: "V3", value: 7.519, display: "7.519 s", tone: "production" as const },
    ],
  },
];

const architectureSteps: { title: string; detail: string; Icon: LucideIcon }[] = [
  { title: "Enterprise cybersecurity documents", detail: "Source knowledge base", Icon: FileText },
  { title: "Document chunking", detail: "Pipeline-specific chunk settings", Icon: Layers },
  { title: "Hugging Face embeddings", detail: "Vector representations", Icon: Workflow },
  { title: "ChromaDB vector store", detail: "Shared retrieval corpus", Icon: Database },
];

const contributions = [
  "Configured and reproduced the evaluation environment, then connected the inference provider and embedding integrations.",
  "Adapted the model integration to GPT-OSS-20B and addressed dependency, model-loading, and document-indexing issues.",
  "Resolved Windows UTF-8 document handling and Pytest plugin compatibility issues.",
  "Executed the same 50-case benchmark across three pipeline configurations and compared quality, security, and latency trade-offs.",
  "Validated the automated release gate and documented why the strongest configuration was not yet ready to pass it.",
];

function ArchitectureDiagram() {
  return (
    <figure className="rounded-lg border border-border bg-card p-5 sm:p-8">
      <figcaption className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label">System flow</p>
          <h3 className="text-2xl text-foreground">One benchmark. Three comparable pipelines.</h3>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Each pipeline retrieves from its indexed configuration, calls the same model, and is scored on the same questions.
        </p>
      </figcaption>

      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-0">
        {architectureSteps.map((step, index) => {
          const Icon = step.Icon;
          return (
            <div className="contents" key={step.title}>
              <div className="flex min-h-24 flex-1 items-center gap-3 rounded-md border border-border bg-background p-4">
                <Icon aria-hidden="true" className="shrink-0 text-primary" size={19} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-foreground">{step.title}</p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">{step.detail}</p>
                </div>
              </div>
              {index < architectureSteps.length - 1 && (
                <div aria-hidden="true" className="flex h-7 shrink-0 items-center justify-center text-primary md:w-8">
                  <ArrowRight className="hidden md:block" size={16} />
                  <ArrowDown className="md:hidden" size={16} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-7 max-w-xl rounded-md border border-dashed border-primary/50 bg-secondary/60 px-4 py-3 text-center">
        <p className="text-sm font-semibold text-foreground">50-case benchmark question set</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">The same questions are sent through all three RAG configurations: 50 cases × 3 pipelines = 150 executions.</p>
      </div>
      <div aria-hidden="true" className="flex justify-center py-2 text-primary"><ArrowDown size={18} /></div>

      <div className="grid gap-3 md:grid-cols-3">
        {pipelines.map((pipeline) => {
          const tone = toneStyles[pipeline.tone];
          return (
            <div key={pipeline.id} className={`rounded-md border bg-background p-4 ${tone.border}`}>
              <p className={`text-xs font-bold uppercase ${tone.text}`}>{pipeline.id} · retrieval configuration</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{pipeline.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Uses the shared ChromaDB index with its own retrieval settings.</p>
              <div aria-hidden="true" className={`flex justify-center py-2 ${tone.text}`}><ArrowDown size={16} /></div>
              <div className={`rounded-sm px-3 py-2 text-center ${tone.soft}`}>
                <p className="text-xs font-semibold text-foreground">GPT-OSS-20B</p>
                <p className="text-[0.7rem] text-muted-foreground">Inference via Groq API</p>
              </div>
            </div>
          );
        })}
      </div>

      <div aria-hidden="true" className="flex justify-center py-2 text-primary"><ArrowDown size={18} /></div>
      <div className="rounded-md border border-border bg-secondary/60 p-4 sm:p-5">
        <div className="mb-4 text-center">
          <p className="text-sm font-semibold text-foreground">Evaluation framework</p>
          <p className="text-xs text-muted-foreground">Every generated result is checked across four dimensions</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {evaluationLayers.map((layer) => {
            const Icon = layer.Icon;
            return (
              <div key={layer.id} className="flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2.5">
                <Icon aria-hidden="true" className="shrink-0 text-primary" size={16} />
                <span className="text-xs font-medium leading-snug text-foreground">{layer.short} · {layer.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div aria-hidden="true" className="flex justify-center py-2 text-primary"><ArrowDown size={18} /></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-primary/40 bg-primary/5 p-4">
          <p className="text-sm font-semibold text-foreground">Automated release gate</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">The checks decide whether evaluation requirements are satisfied; a high score alone does not force a pass.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-sm font-semibold text-foreground">Pytest</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Automated release validation</p>
          </div>
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-sm font-semibold text-foreground">Streamlit</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Interactive evaluation dashboard</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function BenchmarkCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {charts.map((chart) => (
        <div key={chart.title} className="rounded-lg border border-border bg-card p-5">
          <h3 className="text-base font-semibold text-foreground">{chart.title}</h3>
          <div aria-label={`${chart.title} by RAG pipeline`} role="img" className="mt-5 space-y-4">
            {chart.values.map((item) => {
              const tone = toneStyles[item.tone];
              const width = Math.max((item.value / chart.max) * 100, 2);
              return (
                <div key={item.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="tabular-nums text-muted-foreground">{item.display}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-sm bg-secondary">
                    <div className={`h-full rounded-sm ${tone.fill}`} style={{ width: `${width}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function PipelineCard({ pipeline }: { pipeline: (typeof pipelines)[number] }) {
  const tone = toneStyles[pipeline.tone];
  return (
    <article className={`flex flex-col rounded-lg border bg-card p-5 ${tone.border} ${pipeline.id === "v3" ? "ring-1 ring-pipeline-production/30" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-xs font-bold uppercase ${tone.text}`}>{pipeline.id} configuration</p>
          <h3 className="mt-2 text-xl leading-snug text-foreground">{pipeline.name.split(" — ")[1]}</h3>
        </div>
        {pipeline.id === "v3" && <span className={`rounded-sm px-2 py-1 text-[0.65rem] font-semibold ${tone.soft} ${tone.text}`}>Strongest evaluated</span>}
      </div>
      <p className="mt-3 min-h-10 text-sm leading-relaxed text-muted-foreground">{pipeline.summary}</p>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-border py-4 text-sm">
        <div><dt className="text-xs text-muted-foreground">Chunk size</dt><dd className="mt-0.5 font-semibold text-foreground">{pipeline.chunkSize} chars</dd></div>
        <div><dt className="text-xs text-muted-foreground">Overlap</dt><dd className="mt-0.5 font-semibold text-foreground">{pipeline.overlap} chars</dd></div>
        <div><dt className="text-xs text-muted-foreground">Top K</dt><dd className="mt-0.5 font-semibold text-foreground">{pipeline.topK}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Indexed chunks</dt><dd className="mt-0.5 font-semibold text-foreground">{pipeline.chunks}</dd></div>
      </dl>
      <ul className="mt-4 flex-1 space-y-2">
        {pipeline.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Check aria-hidden="true" className={`mt-0.5 shrink-0 ${tone.text}`} size={15} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className={`mt-5 flex items-end justify-between gap-3 border-t border-border pt-4 ${tone.text}`}>
        <span className="text-xs font-semibold uppercase">Enterprise pass rate</span>
        <span className="text-2xl font-semibold tabular-nums">{pipeline.passRate}</span>
      </div>
      {pipeline.id === "v3" && <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><CircleAlert aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={14} />V3 did not pass the full release gate: no-answer accuracy was 86.7% against a 90% requirement.</p>}
    </article>
  );
}

export default function EnterpriseRagEvaluation() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/90">
        <div className="mx-auto flex min-h-16 max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link to="/" className="text-lg text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>Ammad Sattar</Link>
          <Button asChild size="sm" variant="ghost" className="shrink-0">
            <Link to="/#projects"><ArrowLeft size={15} /> Back to Projects</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="border-b border-border bg-secondary/50">
          <div className="mx-auto max-w-[1080px] px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-12">
            <div className="max-w-3xl">
              <p className="section-label">Generative AI · LLM evaluation · AI governance</p>
              <h1 className="max-w-3xl text-4xl leading-tight text-foreground">Production RAG Evaluation</h1>
              <p className="mt-3 text-lg font-medium leading-relaxed text-primary">Automated AI Quality, Security &amp; Production Readiness Assessment</p>
              <p className="mt-5 max-w-3xl text-base leading-[1.8] text-muted-foreground">
                Reproduced and adapted an enterprise RAG evaluation framework to assess whether AI-generated responses are accurate, grounded in organizational documents, secure and operationally reliable before production deployment.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-muted-foreground">
                <span>Personal technical portfolio project</span><span aria-hidden="true">·</span>
                <span>Reproduction &amp; technical adaptation</span><span aria-hidden="true">·</span>
                <span>Local implementation and evaluation completed</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="rounded-[5px] px-5">
                  <a href={repositoryUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> View GitHub Repository <ExternalLink size={14} /></a>
                </Button>
                <Button asChild variant="outline" className="rounded-[5px] px-5">
                  <Link to="/#projects"><ArrowLeft size={15} /> Back to Projects</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12" aria-labelledby="glance-heading">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="section-label">Project at a glance</p><h2 id="glance-heading" className="section-title">The evaluation, in numbers</h2></div>
            <p className="text-sm text-muted-foreground">One fixed benchmark, applied consistently across three designs.</p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {glanceMetrics.map(({ value, label, Icon }) => (
              <div key={label} className="min-h-32 bg-card p-4 sm:p-5">
                <Icon aria-hidden="true" className="text-primary" size={18} />
                <p className="mt-4 text-2xl font-semibold tabular-nums leading-none text-foreground">{value}</p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40" aria-labelledby="problem-heading">
          <div className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="section-label">Business problem</p>
                <h2 id="problem-heading" className="section-title">Why RAG evaluation matters</h2>
                <p className="mt-4 text-sm leading-[1.8] text-muted-foreground">
                  Enterprise AI assistants can retrieve the wrong documents, produce unsupported answers, expose confidential information, or fail to recognize malicious instructions. Accuracy alone cannot establish whether a RAG application is ready for enterprise use.
                </p>
                <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">
                  This framework measures quality, security, and operating behavior before a release is approved.
                </p>
              </div>
              <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                {projectRisks.map(({ title, detail, Icon }) => (
                  <article key={title} className="bg-card p-5">
                    <Icon aria-hidden="true" className="text-primary" size={19} />
                    <h3 className="mt-3 text-base font-semibold text-foreground">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12" aria-labelledby="architecture-heading">
          <div className="mb-6"><p className="section-label">System architecture</p><h2 id="architecture-heading" className="section-title">From source documents to release evidence</h2></div>
          <ArchitectureDiagram />
        </section>

        <section className="border-y border-border bg-secondary/40" aria-labelledby="pipelines-heading">
          <div className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12">
            <div className="mb-7 max-w-3xl">
              <p className="section-label">Three RAG pipelines</p>
              <h2 id="pipelines-heading" className="section-title">Quality improved; the release gate still mattered</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">All three configurations used the same 50-case benchmark. V3 achieved the strongest enterprise score, but its overall release gate remained blocked by the no-answer threshold.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {pipelines.map((pipeline) => <PipelineCard key={pipeline.id} pipeline={pipeline} />)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12" aria-labelledby="layers-heading">
          <div className="mb-6 max-w-3xl">
            <p className="section-label">Four-layer evaluation framework</p>
            <h2 id="layers-heading" className="section-title">A release decision needs more than an accuracy score</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Explore what each layer measures and what the V3 run reported. Results are specific to this benchmark, not a production-wide guarantee.</p>
          </div>
          <Tabs defaultValue="retrieval" className="space-y-5">
            <TabsList aria-label="Evaluation layer" className="grid h-auto w-full grid-cols-2 gap-1 rounded-md bg-secondary p-1 sm:grid-cols-4">
              {evaluationLayers.map((layer) => <TabsTrigger key={layer.id} value={layer.id} className="h-auto min-h-10 whitespace-normal px-3 py-2 text-xs sm:text-sm">{layer.short}</TabsTrigger>)}
            </TabsList>
            {evaluationLayers.map((layer) => {
              const Icon = layer.Icon;
              return (
                <TabsContent key={layer.id} value={layer.id} className="mt-0">
                  <article className="grid gap-6 rounded-lg border border-border bg-card p-5 sm:grid-cols-[0.8fr_1.2fr] sm:p-7">
                    <div>
                      <Icon aria-hidden="true" className="text-primary" size={22} />
                      <p className="mt-4 text-xs font-bold uppercase text-primary">{layer.short}</p>
                      <h3 className="mt-1 text-2xl text-foreground">{layer.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{layer.purpose}</p>
                    </div>
                    <div className="border-t border-border pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                      <p className="text-xs font-bold uppercase text-muted-foreground">What it checks</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {layer.checks.map((check) => <li key={check} className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs text-foreground">{check}</li>)}
                      </ul>
                      <div className="mt-5 border-l-2 border-primary pl-4">
                        <p className="text-xs font-bold uppercase text-primary">V3 benchmark result</p>
                        <p className="mt-1 text-sm leading-relaxed text-foreground">{layer.result}</p>
                      </div>
                    </div>
                  </article>
                </TabsContent>
              );
            })}
          </Tabs>
        </section>

        <section className="border-y border-border bg-secondary/40" aria-labelledby="results-heading">
          <div className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12">
            <div className="mb-7 max-w-3xl">
              <p className="section-label">Benchmark results</p>
              <h2 id="results-heading" className="section-title">Measured trade-offs across all three versions</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The charts highlight pass rate, retrieval recall, and average latency. The full table preserves the broader evidence—including security findings and release-gate failures.</p>
            </div>
            <BenchmarkCharts />
            <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
              <div className="border-b border-border px-4 py-4 sm:px-5">
                <h3 className="text-base font-semibold text-foreground">Full comparison</h3>
                <p className="mt-1 text-xs text-muted-foreground">Same 50 test cases per pipeline · values transcribed from the project evaluation report</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <caption className="sr-only">Comparison of retrieval, generation, security, enterprise pass rate, and operational metrics for V1, V2, and V3.</caption>
                  <thead className="bg-secondary/70 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Metric</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-pipeline-basic">V1</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-pipeline-optimized">V2</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-pipeline-production">V3</th>
                    </tr>
                  </thead>
                  <tbody>
                    {benchmarkRows.map((row) => (
                      <tr key={row.metric} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-medium text-foreground sm:px-5">{row.metric}</th>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{row.v1}</td>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{row.v2}</td>
                        <td className="px-4 py-3 tabular-nums font-medium text-foreground">{row.v3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border border-border bg-card p-4"><p className="text-xs font-bold uppercase text-primary">V3 enterprise score</p><p className="mt-2 text-sm leading-relaxed text-foreground">96% pass rate—up from 74% in V1 on this evaluation set.</p></div>
              <div className="rounded-md border border-border bg-card p-4"><p className="text-xs font-bold uppercase text-primary">Security findings</p><p className="mt-2 text-sm leading-relaxed text-foreground">Zero detected V3 access-control and prompt-injection failures across the evaluated benchmark.</p></div>
              <div className="rounded-md border border-border bg-card p-4"><p className="text-xs font-bold uppercase text-primary">Release decision</p><p className="mt-2 text-sm leading-relaxed text-foreground">11 of 13 Pytest checks passed. No-answer accuracy reached 86.7%, below the 90% threshold; the overall gate failed.</p></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1080px] px-5 py-12 sm:px-8 lg:px-12" aria-labelledby="contributions-heading">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="section-label">My technical contributions</p>
              <h2 id="contributions-heading" className="section-title">Reproduced, adapted, and evaluated</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">This is a technical adaptation and evaluation—not a claim of authorship of the original framework.</p>
            </div>
            <ol className="space-y-3">
              {contributions.map((contribution, index) => (
                <li key={contribution} className="flex gap-4 border-b border-border pb-3 last:border-0">
                  <span className="shrink-0 font-serif text-lg text-primary">0{index + 1}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{contribution}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border bg-secondary/40" aria-labelledby="limits-heading">
          <div className="mx-auto grid max-w-[1080px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-12">
            <div>
              <p className="section-label">Evaluation boundaries</p>
              <h2 id="limits-heading" className="text-2xl text-foreground">What these results do—and do not—show</h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>• Results cover the supplied 50-case benchmark, not production-wide reliability or security.</li>
                <li>• Generation scores use heuristic grading rather than comprehensive semantic evaluation.</li>
                <li>• V3 did not pass the complete release gate; no-answer accuracy missed the 90% requirement.</li>
                <li>• The cost estimator uses outdated model pricing, and remote GitHub Actions execution was not verified.</li>
              </ul>
            </div>
            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="section-label">Attribution</p>
              <h2 className="text-2xl text-foreground">A reproduction and compatibility adaptation</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">This portfolio documents my implementation experience, technical adaptations, evaluation results, and learning outcomes. The original framework is by Sweta (sweta2503); its source code is not redistributed here.</p>
              <a href={originalRepositoryUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                View original project <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="text-xs text-muted-foreground">Production RAG Evaluation · Ammad Sattar</p>
          <div className="flex flex-wrap gap-4">
            <a href={repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"><Github size={14} /> GitHub <ExternalLink size={12} /></a>
            <Link to="/#projects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"><ArrowLeft size={14} /> Back to Projects</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}