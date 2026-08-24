import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Search, 
  Clock, 
  FileText, 
  ArrowRight, 
  Folder, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Layers, 
  X, 
  Loader2,
  Brain,
  HelpCircle,
  Flame
} from 'lucide-react';
import { MaterialItem, UploadPdfResponse } from '../../types';
import { api } from '../../api/client';
import { ImmersivePdfReader } from './ImmersivePdfReader';

export const EstudoHub: React.FC<{ onRefreshUser?: () => void }> = ({ onRefreshUser }) => {
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  
  // Modal de Upload IA (Estilo ConcursaAI)
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>('Direito Tributário');
  const [uploadStep, setUploadStep] = useState<number>(0); // 0: Idle, 1: Uploading, 2: Parsing, 3: AI Extracting, 4: Done
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedResult, setUploadedResult] = useState<UploadPdfResponse | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadMaterials = async () => {
    const res = await api.getMaterials();
    if (res && res.materials) setMaterials(res.materials);
    setLoading(false);
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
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
    setUploadStep(1); // 1. Enviando arquivo

    try {
      // Simula steps visuais de IA para feedback imediato
      setTimeout(() => setUploadStep(2), 700); // 2. Extraindo texto das páginas
      setTimeout(() => setUploadStep(3), 1500); // 3. Cérebro IA analisando edital e pegadinhas

      const res = await api.uploadPdf(selectedFile, selectedSubject);
      if (res && res.success) {
        setUploadedResult(res);
        setUploadStep(4); // 4. Concluído
        await loadMaterials();
        if (onRefreshUser) onRefreshUser();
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
      m.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in select-none">
      
      {/* 1. Header do Pilar 1 com Botão de Ingestão IA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--notion-border)] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--notion-accent)] uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Pilar 1 • Estudo & Doutrina Digital</span>
          </div>
          <h1 className="text-xl font-black tracking-tight text-[var(--notion-text)]">
            Biblioteca de Apostilas & Cérebro IA (ConcursaAI)
          </h1>
          <p className="text-xs text-[var(--notion-text-secondary)]">
            Leitura de PDFs com ingestão semântica inteligente, mapeamento de edital, radar de pegadinhas e chat contextual com a apostila.
          </p>
        </div>

        {/* Botão de Ingestão Inteligente */}
        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-[var(--notion-accent)] hover:bg-[var(--notion-accent)]/90 text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-2 shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Importar & Analisar PDF com IA</span>
        </button>
      </div>

      {/* 2. Barra de Busca */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--notion-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por disciplina, título da apostila ou pegadinha..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)] transition-colors shadow-xs"
        />
      </div>

      {/* 3. Grid de Apostilas em Blocos Notion Modernos */}
      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-[var(--notion-text-muted)] flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-[var(--notion-accent)]" />
          <span>Indexando acervo e matriz de conhecimento...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] text-center space-y-3">
          <Brain className="w-10 h-10 text-[var(--notion-text-muted)] mx-auto opacity-50" />
          <div className="text-sm font-bold text-[var(--notion-text)]">
            Nenhuma apostila encontrada para "{search}".
          </div>
          <div className="text-xs text-[var(--notion-text-secondary)] max-w-md mx-auto">
            Faça upload do seu material em PDF para que a IA extraia automaticamente tópicos, pegadinhas e gere flashcards.
          </div>
          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] hover:border-[var(--notion-accent)] transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <UploadCloud className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
            <span>Adicionar Primeira Apostila</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((mat) => {
            const pct = Math.round(((mat.currentPage || 1) / (mat.totalPages || 45)) * 100);
            const ai = mat.ai_knowledge;

            return (
              <div
                key={mat.id}
                onClick={() => setSelectedMaterial(mat)}
                className="p-5 rounded-3xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-[var(--notion-accent)] transition-all flex flex-col justify-between group cursor-pointer shadow-xs hover:shadow-md space-y-4"
              >
                <div className="space-y-2.5">
                  {/* Tag de Matéria & Páginas */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span className="px-2 py-0.5 rounded-lg bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold truncate max-w-[170px] border border-[var(--notion-border-subtle)]">
                      {mat.subject}
                    </span>
                    <span>Pág. {mat.currentPage || 1}/{mat.totalPages || 45}</span>
                  </div>

                  {/* Título da Apostila */}
                  <h3 className="text-sm font-bold text-[var(--notion-text)] group-hover:text-[var(--notion-accent)] transition-colors line-clamp-2">
                    {mat.title}
                  </h3>

                  {/* Resumo da IA se disponível */}
                  {ai?.summary && (
                    <p className="text-[11px] text-[var(--notion-text-secondary)] line-clamp-2 leading-relaxed">
                      {ai.summary}
                    </p>
                  )}

                  {/* Badges de Conhecimento Inteligente */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>IA Indexada</span>
                    </span>

                    {ai?.topics && ai.topics.length > 0 && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center gap-1">
                        <Layers className="w-2.5 h-2.5" />
                        <span>{ai.topics.length} Tópicos</span>
                      </span>
                    )}

                    {ai?.banca_traps && ai.banca_traps.length > 0 && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>{ai.banca_traps.length} Pegadinhas</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Barra de Leitura e Botão de Abertura */}
                <div className="space-y-2 pt-3 border-t border-[var(--notion-border-subtle)]">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span>Leitura Ativa</span>
                    <span className="font-bold text-[var(--notion-text)]">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[var(--notion-card)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[var(--notion-accent)] transition-all duration-300" 
                      style={{ width: `${pct}%` }} 
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--notion-accent)] pt-1">
                    <span>Abrir Leitor com Tutor IA</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL DE INGESTÃO INTELIGENTE COM IA (CONCURSA AI)          */}
      {/* ============================================================ */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[var(--notion-surface)] border border-[var(--notion-border)] rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl relative">
            
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-[var(--notion-border)] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[var(--notion-accent)]/10 text-[var(--notion-accent)] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-sm font-black text-[var(--notion-text)] font-mono uppercase tracking-wider">
                  Ingestão Inteligente de PDF (ConcursaAI)
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={uploadStep > 0 && uploadStep < 4}
                className="p-1 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conteúdo Principal do Modal */}
            {uploadStep === 0 && (
              <div className="space-y-4">
                {/* Dropzone de PDF */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[var(--notion-border)] hover:border-[var(--notion-accent)] rounded-2xl p-6 text-center cursor-pointer transition-all bg-[var(--notion-card)]/50 hover:bg-[var(--notion-card)] space-y-2"
                >
                  <UploadCloud className="w-8 h-8 text-[var(--notion-accent)] mx-auto" />
                  <div className="text-xs font-bold text-[var(--notion-text)]">
                    {selectedFile ? selectedFile.name : 'Clique para selecionar o PDF da apostila'}
                  </div>
                  <div className="text-[10px] text-[var(--notion-text-secondary)] font-mono">
                    {selectedFile ? `${Math.round(selectedFile.size / 1024)} KB` : 'Suporta PDFs de cursos, leis secas ou resumos (até 50MB)'}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>

                {/* Seletor de Disciplina do Edital */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                    Disciplina Oficial do Edital
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] font-semibold focus:outline-none focus:border-[var(--notion-accent)]"
                  >
                    <option value="Direito Tributário">Direito Tributário</option>
                    <option value="Legislação Aduaneira">Legislação Aduaneira</option>
                    <option value="Direito Previdenciário">Direito Previdenciário</option>
                    <option value="Fluência em Dados / SQL">Fluência em Dados / SQL</option>
                    <option value="Língua Portuguesa">Língua Portuguesa</option>
                    <option value="Direito Constitucional">Direito Constitucional</option>
                    <option value="Direito Administrativo">Direito Administrativo</option>
                    <option value="Contabilidade Geral">Contabilidade Geral</option>
                    <option value="Raciocínio Lógico-Matemático">Raciocínio Lógico-Matemático</option>
                    <option value="Legislação Tributária Federal">Legislação Tributária Federal</option>
                    <option value="Administração Geral e Pública">Administração Geral e Pública</option>
                    <option value="Estatística Básica & Inferencial">Estatística Básica & Inferencial</option>
                    <option value="Língua Inglesa">Língua Inglesa</option>
                  </select>
                </div>

                {uploadError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-semibold">
                    {uploadError}
                  </div>
                )}

                {/* Botão de Envio */}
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
                  <Sparkles className="w-4 h-4" />
                  <span>Iniciar Ingestão & Extração de Conhecimento</span>
                </button>
              </div>
            )}

            {/* Progresso da IA em Tempo Real (Steps 1 a 3) */}
            {uploadStep >= 1 && uploadStep <= 3 && (
              <div className="py-6 space-y-5 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-[var(--notion-accent)] mx-auto" />
                <div className="space-y-1">
                  <div className="text-sm font-black text-[var(--notion-text)]">
                    {uploadStep === 1 && '1/3. Enviando apostila para o banco local...'}
                    {uploadStep === 2 && '2/3. Extraindo texto integral e identificando seções...'}
                    {uploadStep === 3 && '3/3. Cérebro IA mapeando edital, pegadinhas e flashcards...'}
                  </div>
                  <div className="text-xs text-[var(--notion-text-secondary)]">
                    Construindo a Matriz de Conhecimento e indexando para o Chat Contextual.
                  </div>
                </div>

                {/* Barra de Progresso Animada */}
                <div className="w-full h-2 bg-[var(--notion-card)] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[var(--notion-accent)] transition-all duration-500"
                    style={{ width: uploadStep === 1 ? '30%' : uploadStep === 2 ? '65%' : '90%' }}
                  />
                </div>
              </div>
            )}

            {/* Sucesso & Conclusão (Step 4) */}
            {uploadStep === 4 && uploadedResult && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <div className="text-xs font-black text-emerald-600 dark:text-emerald-400 font-mono uppercase">
                    Apostila Indexada com Sucesso (+50 XP)!
                  </div>
                  <div className="text-xs text-[var(--notion-text)] font-semibold">
                    {uploadedResult.material.title}
                  </div>
                </div>

                {/* Métricas Extraídas */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">TÓPICOS</div>
                    <div className="font-black text-[var(--notion-text)]">
                      {uploadedResult.ai_knowledge.topics?.length || 0}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">FLASHCARDS</div>
                    <div className="font-black text-[var(--notion-accent)]">
                      {uploadedResult.ai_knowledge.flashcards?.length || 0}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border-subtle)]">
                    <div className="font-mono text-[10px] text-[var(--notion-text-muted)]">QUESTÕES</div>
                    <div className="font-black text-emerald-500">
                      {uploadedResult.ai_knowledge.questions?.length || 0}
                    </div>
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
                    className="flex-1 py-2.5 rounded-xl bg-[var(--notion-accent)] text-white text-xs font-bold cursor-pointer hover:bg-[var(--notion-accent)]/90 transition-all flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Abrir Leitor Agora</span>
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
