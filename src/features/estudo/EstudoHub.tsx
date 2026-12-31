import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  ArrowRight,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Layers,
  X,
  Loader2,
  Brain,
  Info
} from 'lucide-react';
import { MaterialItem, UploadPdfResponse } from '../../types';
import { api } from '../../api/client';
import { useStudyStore } from '../../store/useStudyStore';
import { ImmersivePdfReader } from './ImmersivePdfReader';

const BACEN_PDF_SUBJECT_OPTIONS = [
  'B4 · Probabilidade, Estatística & Econometria',
  'B1 · Arquitetura, Modelagem & Bancos de Dados (SQL)',
  'B6 · Machine Learning, Ciência de Dados & IA (LLMs/RAG)',
  'B3 · Engenharia, Integração & Processamento de Dados',
  'B7 · Governança (DAMA), Qualidade, LGPD & IA Responsável',
  'B2 · Programação & Eng. de Software (Python, Git, Docker)',
  'B5 · Análise, BI & Visualização (Power BI, DAX, KPIs)',
  'B8 · Inteligência de Decisão & Setor Público',
  'Língua Portuguesa (FGV)',
  'Língua Inglesa Técnica (FGV)',
  'Raciocínio Lógico-Matemático (RLM)',
  'Legislação & Ética (Leis 8.112, 8.429, 12.846)',
  'Edital & Estratégia',
  'Simulados FGV · Dados'
];

export const EstudoHub: React.FC<{ onRefreshUser?: () => void }> = ({ onRefreshUser }) => {
  const { selectedSubjectFilter, backupStateLocally } = useStudyStore();
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [search, setSearch] = useState<string>(selectedSubjectFilter || '');
  const [loading, setLoading] = useState<boolean>(true);

  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>(BACEN_PDF_SUBJECT_OPTIONS[0]);
  const [uploadStep, setUploadStep] = useState<number>(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedResult, setUploadedResult] = useState<UploadPdfResponse | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadMaterials = async () => {
    const res = await api.getMaterials();
    if (res?.materials) setMaterials(res.materials);
    setLoading(false);
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  useEffect(() => {
    if (!showUploadModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (uploadStep === 0 || uploadStep === 4)) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showUploadModal, uploadStep]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        setUploadError('Por favor, selecione um arquivo PDF válido.');
        return;
      }
      setSelectedFile(file);
      setUploadError(null);
    }
  };

  const handleStartAiIngestion = async () => {
    if (!selectedFile) return;
    setUploadError(null);
    setUploadStep(1);

    try {
      const t1 = setTimeout(() => setUploadStep(2), 600);
      const t2 = setTimeout(() => setUploadStep(3), 1300);

      const res = await api.uploadPdf(selectedFile, selectedSubject);
      clearTimeout(t1);
      clearTimeout(t2);

      if (res?.success) {
        setUploadedResult(res);
        setUploadStep(4);
        await loadMaterials();
        onRefreshUser?.();
        backupStateLocally();
      } else {
        setUploadError('Falha ao processar o PDF. Verifique o arquivo e tente novamente.');
        setUploadStep(0);
      }
    } catch (err: any) {
      setUploadError(`Erro no envio: ${err?.message || 'Falha na conexão'}`);
      setUploadStep(0);
    }
  };

  const handleCloseModal = () => {
    setShowUploadModal(false);
    setSelectedFile(null);
    setUploadStep(0);
    setUploadError(null);
    setUploadedResult(null);
  };

  if (selectedMaterial) {
    return (
      <ImmersivePdfReader
        material={selectedMaterial}
        onRefreshUser={onRefreshUser || (() => {})}
        onBack={() => {
          setSelectedMaterial(null);
          loadMaterials();
        }}
      />
    );
  }

  const filtered = materials.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.fileName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 max-w-6xl mx-auto overflow-y-auto space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Pilar 1 • Biblioteca Oficial BACEN 2027</span>
          </div>
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Edital, Provas FGV & Apostilas do Curso
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Leitura imersiva com grifos ópticos, chat contextual com o PDF e geração automática de questões e flashcards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2 shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Importar PDF com IA</span>
        </button>
      </div>

      {/* Banner informativo sobre o curso do Gran em 06/01 */}
      <div className="p-3.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-accent)]/30 flex items-start gap-2.5 text-xs text-[var(--notion-text-secondary)]">
        <Info className="w-4 h-4 text-[var(--notion-accent)] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="text-[var(--notion-text)]">Acervo inicial:</strong> Edital nº 01/2026 + 7 Provas FGV (2024–2026).
          Quando o curso pós-edital do Gran Concursos abrir em <strong>06/01</strong>, coloque os arquivos em{' '}
          <code className="px-1 py-0.5 rounded bg-[var(--notion-card)] font-mono text-[10px]">conteudo_pdfs_estudo/bacen_2027/curso_gran/</code>{' '}
          ou clique em <strong>Importar PDF com IA</strong> para indexar cada aula.
        </span>
      </div>

      {/* Busca */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--notion-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <label htmlFor="material-search" className="sr-only">Buscar material</label>
        <input
          id="material-search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por Edital, CVM, TJ-RJ, MPE-ES, AL-GO, EPE ou disciplina..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)] transition-colors shadow-xs"
        />
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-[var(--notion-text-muted)] flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-[var(--notion-accent)]" />
          <span>Indexando acervo BACEN 2027...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-3">
          <Brain className="w-10 h-10 text-[var(--notion-text-muted)] mx-auto opacity-50" aria-hidden="true" />
          <div className="text-sm font-bold text-[var(--notion-text)]">
            Nenhum PDF encontrado para "{search}".
          </div>
          <div className="flex items-center justify-center gap-2">
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="px-4 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] cursor-pointer"
              >
                Limpar filtro
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
            >
              <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Importar PDF</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((mat) => {
            const pct = Math.min(100, Math.round(((mat.currentPage || 1) / Math.max(1, mat.totalPages || 20)) * 100));
            const ai = mat.ai_knowledge;
            const sizeKb = mat.fileSize ? `${(mat.fileSize / 1024).toFixed(0)} KB` : null;

            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelectedMaterial(mat)}
                className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-[var(--notion-accent)] transition-all flex flex-col justify-between group cursor-pointer shadow-xs hover:shadow-md space-y-4 text-left"
              >
                <div className="space-y-2.5 w-full">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span className="px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold truncate max-w-[180px] border border-[var(--notion-border-subtle)]">
                      {mat.subject}
                    </span>
                    <span className="shrink-0">
                      Pág. {mat.currentPage || 1}/{mat.totalPages || 20}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[var(--notion-text)] group-hover:text-[var(--notion-accent)] transition-colors line-clamp-2">
                    {mat.title}
                  </h3>

                  {ai?.summary ? (
                    <p className="text-[11px] text-[var(--notion-text-secondary)] line-clamp-2 leading-relaxed">
                      {ai.summary}
                    </p>
                  ) : (
                    <p className="text-[11px] font-mono text-[var(--notion-text-muted)] truncate">
                      {mat.fileName} {sizeKb ? `• ${sizeKb}` : ''}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ai?.topics && ai.topics.length > 0 && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center gap-1">
                        <Layers className="w-2.5 h-2.5" aria-hidden="true" />
                        <span>{ai.topics.length} Tópicos</span>
                      </span>
                    )}
                    {ai?.banca_traps && ai.banca_traps.length > 0 && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <AlertTriangle className="w-2.5 h-2.5" aria-hidden="true" />
                        <span>{ai.banca_traps.length} Pegadinhas</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-[var(--notion-border-subtle)] w-full">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span>Progresso</span>
                    <span className="font-bold text-[var(--notion-text)]">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[var(--notion-card)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--notion-accent)] transition-all duration-300" style={{ width: `${pct}%` }} />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--notion-accent)] pt-1">
                    <span>Abrir Leitor & Tutor IA</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modal de Ingestão de PDF com IA */}
      {showUploadModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-modal-title"
        >
          <div className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[var(--notion-accent)]/10 text-[var(--notion-accent)] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <h2 id="upload-modal-title" className="text-sm font-black text-[var(--notion-text)] font-mono uppercase tracking-wider">
                  Importar PDF BACEN 2027
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fechar janela de importação"
                onClick={handleCloseModal}
                disabled={uploadStep > 0 && uploadStep < 4}
                className="p-1.5 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {uploadStep === 0 && (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-[var(--notion-border)] hover:border-[var(--notion-accent)] rounded-2xl p-6 text-center cursor-pointer transition-all bg-[var(--notion-card)]/50 hover:bg-[var(--notion-card)] space-y-2"
                >
                  <UploadCloud className="w-8 h-8 text-[var(--notion-accent)] mx-auto" aria-hidden="true" />
                  <div className="text-xs font-bold text-[var(--notion-text)]">
                    {selectedFile ? selectedFile.name : 'Clique para selecionar o PDF (Gran, FGV ou resumo)'}
                  </div>
                  <div className="text-[10px] text-[var(--notion-text-secondary)] font-mono">
                    {selectedFile ? `${Math.round(selectedFile.size / 1024)} KB` : 'Arquivos PDF até 50 MB'}
                  </div>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="space-y-1.5">
                  <label htmlFor="bacen-pdf-subject" className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)] block">
                    Disciplina Oficial BACEN 2027
                  </label>
                  <select
                    id="bacen-pdf-subject"
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] font-semibold focus:outline-none focus:border-[var(--notion-accent)]"
                  >
                    {BACEN_PDF_SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                {uploadError && (
                  <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-semibold">
                    {uploadError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleStartAiIngestion}
                  disabled={!selectedFile}
                  className={`w-full py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    selectedFile
                      ? 'bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white cursor-pointer shadow-xs'
                      : 'bg-[var(--notion-card)] text-[var(--notion-text-muted)] cursor-not-allowed border border-[var(--notion-border)]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Indexar Aula & Extrair Flashcards / Questões</span>
                </button>
              </div>
            )}

            {uploadStep >= 1 && uploadStep <= 3 && (
              <div className="py-6 space-y-5 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-[var(--notion-accent)] mx-auto" />
                <div className="space-y-1">
                  <div className="text-sm font-black text-[var(--notion-text)]">
                    {uploadStep === 1 && '1/3. Enviando PDF para indexação...'}
                    {uploadStep === 2 && '2/3. Extraindo texto e criando chunks RAG...'}
                    {uploadStep === 3 && '3/3. Gerando pegadinhas FGV, questões e flashcards...'}
                  </div>
                </div>
                <div className="w-full h-2 bg-[var(--notion-card)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--notion-accent)] transition-all duration-500"
                    style={{ width: uploadStep === 1 ? '30%' : uploadStep === 2 ? '65%' : '90%' }}
                  />
                </div>
              </div>
            )}

            {uploadStep === 4 && uploadedResult && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" aria-hidden="true" />
                  <div className="text-xs font-black text-emerald-600 dark:text-emerald-400 font-mono uppercase">
                    PDF Indexado com Sucesso (+50 XP)!
                  </div>
                  <div className="text-xs text-[var(--notion-text)] font-semibold">
                    {uploadedResult.material.title}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">TÓPICOS</div>
                    <div className="font-black text-[var(--notion-text)]">{uploadedResult.ai_knowledge.topics?.length || 0}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">FLASHCARDS</div>
                    <div className="font-black text-[var(--notion-accent)]">{uploadedResult.ai_knowledge.flashcards?.length || 0}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">QUESTÕES</div>
                    <div className="font-black text-emerald-500">{uploadedResult.ai_knowledge.questions?.length || 0}</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const mat = uploadedResult.material;
                      handleCloseModal();
                      setSelectedMaterial(mat);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer hover:bg-[var(--notion-accent)]/90 flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir Leitor</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
