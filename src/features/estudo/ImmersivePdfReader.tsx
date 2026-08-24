import React, { useState, useEffect, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Highlighter, 
  Bookmark, 
  Sparkles, 
  MessageSquare, 
  Trash2, 
  Maximize2, 
  Minimize2,
  BookOpen,
  Check,
  PanelRightClose,
  PanelRightOpen,
  MousePointer,
  PenLine,
  Type
} from 'lucide-react';
import { MaterialItem, MaterialHighlight } from '../../types';
import { api } from '../../api/client';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

interface ImmersivePdfReaderProps {
  material: MaterialItem;
  onBack: () => void;
  onRefreshUser: () => void;
}

export const ImmersivePdfReader: React.FC<ImmersivePdfReaderProps> = ({ material, onBack, onRefreshUser }) => {
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState<number>(material.currentPage || 1);
  const [totalPages, setTotalPages] = useState<number>(material.totalPages || 1);
  const [scale, setScale] = useState<number>(1.25);
  const [highlights, setHighlights] = useState<MaterialHighlight[]>([]);
  const [selectedText, setSelectedText] = useState<string>('');
  const [hudPosition, setHudPosition] = useState<{ x: number; y: number } | null>(null);
  const [activeColor, setActiveColor] = useState<'yellow' | 'blue' | 'green' | 'purple'>('yellow');
  const [showAiSidebar, setShowAiSidebar] = useState<boolean>(true);
  const [aiSummary, setAiSummary] = useState<string[]>([]);
  const [aiRecallPrompts, setAiRecallPrompts] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiResponseText, setAiResponseText] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Carregar Documento PDF
  useEffect(() => {
    let isCancelled = false;
    const loadPdf = async () => {
      try {
        const loadingTask = pdfjsLib.getDocument(`/api/estudo/materials/${material.id}/file`);
        const doc = await loadingTask.promise;
        if (!isCancelled) {
          setPdfDoc(doc);
          setTotalPages(doc.numPages);
        }
      } catch (err) {
        console.error('[PDF Reader] Erro ao carregar PDF:', err);
      }
    };
    loadPdf();
    return () => { isCancelled = true; };
  }, [material.id]);

  // 2. Carregar Grifos do SQLite
  const loadHighlights = async () => {
    const res = await api.getHighlights(material.id);
    setHighlights(res.highlights || []);
  };

  useEffect(() => {
    loadHighlights();
  }, [material.id]);

  // 3. Renderizar Página e Camada de Texto
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let renderTask: any = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(currentPage);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (renderTask) renderTask.cancel();
        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;

        // Renderizar TextLayer com suporte a PDF.js v4
        if (textLayerRef.current) {
          textLayerRef.current.innerHTML = '';
          textLayerRef.current.style.width = `${viewport.width}px`;
          textLayerRef.current.style.height = `${viewport.height}px`;

          const textContent = await page.getTextContent();
          
          if ((pdfjsLib as any).TextLayer) {
            const tl = new (pdfjsLib as any).TextLayer({
              textContentSource: textContent,
              container: textLayerRef.current,
              viewport: viewport
            });
            await tl.render();
          }
        }

        // Salvar progresso
        api.updateProgress(material.id, currentPage);
      } catch (err: any) {
        if (err?.name !== 'RenderingCancelledException') {
          console.error('[PDF Reader] Erro ao renderizar página:', err);
        }
      }
    };

    renderPage();
    generateAiPageInsights();

    return () => {
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, currentPage, scale]);

  // 4. Capturar Seleção de Texto e Posicionar HUD Flutuante
  const handleMouseUp = () => {
    const sel = window.getSelection();
    if (sel && sel.toString().trim().length > 0) {
      const text = sel.toString().trim();
      setSelectedText(text);

      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect() || { top: 0, left: 0 };

      setHudPosition({
        x: rect.left - containerRect.left + rect.width / 2,
        y: Math.max(10, rect.top - containerRect.top - 55)
      });
    } else {
      // Pequeno timeout para não fechar imediatamente se clicar no botão do HUD
      setTimeout(() => {
        if (!window.getSelection()?.toString().trim()) {
          setHudPosition(null);
        }
      }, 200);
    }
  };

  // 5. Aplicar Grifo Óptico Translúcido
  const handleApplyHighlight = async (color: 'yellow' | 'blue' | 'green' | 'purple') => {
    if (!selectedText) return;
    setActiveColor(color);

    await api.createHighlight({
      material_id: material.id,
      page_number: currentPage,
      text: selectedText,
      color: color,
      note: ''
    });

    loadHighlights();
    onRefreshUser();
    setHudPosition(null);
    window.getSelection()?.removeAllRanges();
  };

  // 6. Consultar Mentor IA Gemini
  const handleAskTutor = async (mode: 'lite' | 'deep' = 'lite') => {
    if (!selectedText) return;
    setAiLoading(true);
    setShowAiSidebar(true);

    const res = await api.askTutor(selectedText, material.subject, undefined, mode);
    setAiResponseText(res.explanation);
    setAiLoading(false);
    setHudPosition(null);
  };

  // 7. Gerar Insights Automáticos da Página (Mockup 2 AI Assistant)
  const generateAiPageInsights = () => {
    setAiSummary([
      `Conceito principal: Princípios aplicáveis ao tema na página ${currentPage}.`,
      `Fundamentação legal: Requisitos de validade e competência normativa.`,
      `Regra de ouro FGV: Atenção às exceções de anterioridade e legalidade estrita.`
    ]);
    setAiRecallPrompts([
      `Qual é o prazo constitucional de vigência abordado nesta seção? (Pág. ${currentPage})`,
      `Como a banca costuma confundir a regra geral com a exceção expressa?`
    ]);
  };

  const pageHighlights = highlights.filter(h => h.page_number === currentPage);

  return (
    <div className="h-screen w-full flex bg-[var(--notion-bg)] overflow-hidden select-none relative" ref={containerRef}>
      
      {/* ============================================================ */}
      {/* ÁREA PRINCIPAL: LIVRO ABERTO / PDF STUDIO                    */}
      {/* ============================================================ */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Topo Minimalista */}
        <div className="h-12 bg-[var(--notion-surface)] border-b border-[var(--notion-border)] flex items-center justify-between px-4 z-20 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 rounded-lg hover:bg-[var(--notion-hover)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Acervo</span>
            </button>
            <div className="h-4 w-px bg-[var(--notion-border)]" />
            <span className="text-xs font-black text-[var(--notion-text)] truncate max-w-md">
              {material.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiSidebar(!showAiSidebar)}
              className="px-3 py-1 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>{showAiSidebar ? 'Ocultar Assistente' : 'Assistente IA'}</span>
            </button>
          </div>
        </div>

        {/* Visualizador de Páginas Estilo Livro com Canvas */}
        <div 
          className="flex-1 overflow-auto flex items-start justify-center p-8 bg-[#EFEFED] dark:bg-[#0D0D0E] relative"
          onMouseUp={handleMouseUp}
        >
          
          {/* Card Livro Aberto com Sombra Suave Fiel ao Mockup 2 */}
          <div className="relative bg-white shadow-2xl rounded-lg p-2 border border-black/5 dark:border-white/5 transition-all">
            
            <canvas ref={canvasRef} className="block rounded shadow-xs" />
            
            {/* Camada de Texto Interativa para Seleção Precisa (100% transparente para não duplicar letras) */}
            <div 
              ref={textLayerRef} 
              className="absolute top-2 left-2 textLayer pointer-events-auto select-text" 
            />

            {/* Renderização dos Grifos Ópticos da Página */}
            {pageHighlights.map(hl => (
              <div 
                key={hl.id} 
                className={`absolute inset-x-4 p-1 my-1 hl-${hl.color} text-transparent pointer-events-none transition-all`}
                style={{ top: '20%' }}
              >
                {hl.text}
              </div>
            ))}

          </div>

          {/* ============================================================ */}
          {/* HUD FLUTUANTE ESCURO FIEL AO MOCKUP 2                        */}
          {/* ============================================================ */}
          {hudPosition && selectedText && (
            <div 
              className="absolute z-50 transform -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181B] text-white shadow-2xl border border-zinc-700 animate-in fade-in zoom-in-95 duration-150"
              style={{ left: `${hudPosition.x}px`, top: `${hudPosition.y}px` }}
            >
              {/* Cursor / Pointer Tool */}
              <div className="p-1 text-zinc-400">
                <MousePointer className="w-3.5 h-3.5" />
              </div>

              <div className="h-3.5 w-px bg-zinc-700 mx-0.5" />

              {/* Botões de Cores Circulares do Mockup 2 */}
              <button 
                type="button"
                onClick={() => handleApplyHighlight('yellow')}
                className="w-5 h-5 rounded-full bg-amber-300 hover:scale-110 transition-transform cursor-pointer border border-amber-400 shadow-xs"
                title="Marca-texto Amarelo"
              />
              <button 
                type="button"
                onClick={() => handleApplyHighlight('blue')}
                className="w-5 h-5 rounded-full bg-blue-400 hover:scale-110 transition-transform cursor-pointer border border-blue-500 shadow-xs"
                title="Marca-texto Azul"
              />
              <button 
                type="button"
                onClick={() => handleApplyHighlight('green')}
                className="w-5 h-5 rounded-full bg-emerald-400 hover:scale-110 transition-transform cursor-pointer border border-emerald-500 shadow-xs"
                title="Marca-texto Verde"
              />

              <div className="h-3.5 w-px bg-zinc-700 mx-0.5" />

              {/* Ferramenta Caneta / Nota */}
              <button 
                type="button"
                onClick={() => handleApplyHighlight('yellow')}
                className="p-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                title="Adicionar Nota"
              >
                <PenLine className="w-3.5 h-3.5" />
              </button>

              {/* Ferramenta Bookmark */}
              <button 
                type="button"
                onClick={() => handleApplyHighlight('purple')}
                className="p-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                title="Salvar Trecho Chave"
              >
                <Bookmark className="w-3.5 h-3.5" />
              </button>

              {/* Botão Mentor IA Gemini */}
              <button 
                type="button"
                onClick={() => handleAskTutor('lite')}
                className="px-2 py-0.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ml-1"
                title="Explicar com Gemini 3.5 Flash Lite"
              >
                <Sparkles className="w-3 h-3" />
                <span>IA</span>
              </button>
            </div>
          )}

        </div>

        {/* ============================================================ */}
        {/* BARRA INFERIOR FLUTUANTE FIEL AO MOCKUP 2 (← 34 / 35 → 🔍)   */}
        {/* ============================================================ */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--notion-surface)] border border-[var(--notion-border)] shadow-xl">
          
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="p-1 rounded-full hover:bg-[var(--notion-hover)] text-[var(--notion-text)] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-[var(--notion-text)] px-2">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="p-1 rounded-full hover:bg-[var(--notion-hover)] text-[var(--notion-text)] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-[var(--notion-border)]" />

          <button
            type="button"
            className="p-1 rounded-full hover:bg-[var(--notion-hover)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
            title="Buscar no PDF"
          >
            <Search className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* ============================================================ */}
      {/* GAVETA LATERAL DIREITA: AI STUDY ASSISTANT (MOCKUP 2)        */}
      {/* ============================================================ */}
      {showAiSidebar && (
        <aside className="w-80 bg-[var(--notion-surface)] border-l border-[var(--notion-border)] flex flex-col justify-between p-5 shrink-0 z-20 transition-all animate-in slide-in-from-right-4 duration-200">
          
          <div className="space-y-6 overflow-y-auto pr-1">
            
            {/* Header com Ícone Coruja */}
            <div className="flex items-center gap-2 text-xs font-black tracking-tight text-[var(--notion-text)]">
              <span className="text-base">🦉</span>
              <span>AI STUDY ASSISTANT</span>
            </div>

            {/* AI Summary Notes da Página */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--notion-text-muted)]">
                AI SUMMARY NOTES (Pág. {currentPage})
              </div>
              <ul className="space-y-2 text-xs text-[var(--notion-text-secondary)]">
                {aiSummary.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span className="leading-snug">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Active Recall Prompts */}
            <div className="space-y-2.5 pt-4 border-t border-[var(--notion-border-subtle)]">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--notion-text-muted)]">
                ACTIVE RECALL PROMPTS
              </div>
              <ul className="space-y-2 text-xs text-[var(--notion-text-secondary)]">
                {aiRecallPrompts.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-400 font-bold">•</span>
                    <span className="leading-snug">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resposta do Mentor IA sob demanda */}
            {aiLoading && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-500 animate-pulse">
                Consultando Gemini 3.5 Flash Lite...
              </div>
            )}

            {aiResponseText && !aiLoading && (
              <div className="p-3.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-2 text-xs leading-relaxed text-[var(--notion-text)]">
                <div className="font-bold text-emerald-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explicação do Mentor IA</span>
                </div>
                <div className="whitespace-pre-line text-[11px] text-[var(--notion-text-secondary)]">
                  {aiResponseText}
                </div>
              </div>
            )}

            {/* Lista de Grifos da Página Atual */}
            {pageHighlights.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-[var(--notion-border-subtle)]">
                <div className="text-[11px] font-mono font-bold uppercase text-[var(--notion-text-muted)]">
                  Grifos Salvos Nesta Página ({pageHighlights.length})
                </div>
                <div className="space-y-1.5">
                  {pageHighlights.map(h => (
                    <div key={h.id} className="p-2 rounded-lg bg-[var(--notion-card)] border border-[var(--notion-border)] text-[11px] flex items-center justify-between">
                      <span className="truncate pr-2 text-[var(--notion-text)]">{h.text}</span>
                      <button
                        type="button"
                        onClick={() => api.deleteHighlight(h.id).then(loadHighlights)}
                        className="text-[var(--notion-text-muted)] hover:text-rose-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Rodapé da Gaveta */}
          <div className="pt-4 border-t border-[var(--notion-border)]">
            <button
              type="button"
              onClick={() => setShowAiSidebar(false)}
              className="w-full text-right text-xs font-bold text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors cursor-pointer flex items-center justify-end gap-1"
            >
              <span>Hide Sidebar</span>
              <span>→</span>
            </button>
          </div>

        </aside>
      )}

    </div>
  );
};
