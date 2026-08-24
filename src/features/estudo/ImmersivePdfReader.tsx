import React, { useState, useEffect, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { 
  ArrowLeft, 
  ArrowRight,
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

  // Estado da Sidebar IA com 3 Abas
  const [sidebarTab, setSidebarTab] = useState<'chat' | 'traps' | 'topics'>('chat');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string; citations?: { page: number; text: string }[] }[]>([
    {
      sender: 'ai',
      text: `Olá! Sou seu Mentor IA integrado a esta apostila. Você pode me fazer qualquer pergunta sobre o texto, pedir resumos, exemplos práticos ou alertas de pegadinhas da banca!`
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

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

        // Renderizar TextLayer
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

  // 6. Consultar Mentor IA Gemini para Trecho Selecionado
  const handleAskTutor = async (mode: 'lite' | 'deep' = 'lite') => {
    if (!selectedText) return;
    setShowAiSidebar(true);
    setSidebarTab('chat');
    
    // Adiciona como pergunta no chat
    const userMsg = `Explique este trecho: "${selectedText.slice(0, 100)}..."`;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatLoading(true);

    const res = await api.askTutor(selectedText, material.subject, undefined, mode);
    setChatMessages(prev => [...prev, { sender: 'ai', text: res.explanation }]);
    setChatLoading(false);
    setHudPosition(null);
  };

  // 7. Chat com o PDF (RAG ConcursaAI)
  const handleSendChatMessage = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim()) return;

    setChatMessages(prev => [...prev, { sender: 'user', text: textToSend }]);
    if (!presetText) setChatInput('');
    setChatLoading(true);

    try {
      const res = await api.chatWithPdf(material.id, textToSend);
      setChatMessages(prev => [...prev, { 
        sender: 'ai', 
        text: res.reply,
        citations: res.citations
      }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { 
        sender: 'ai', 
        text: 'Erro ao consultar a apostila. Verifique sua conexão e tente novamente.' 
      }]);
    }

    setChatLoading(false);
    setTimeout(() => chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  // 8. Gerar Insights Automáticos da Página
  const generateAiPageInsights = () => {
    setAiSummary([
      `Conceito principal: Princípios e normas aplicáveis na página ${currentPage}.`,
      `Fundamentação legal: Requisitos normativos de validade formal e material.`,
      `Regra de ouro FGV: Atenção às exceções expressas na legislação correlata.`
    ]);
    setAiRecallPrompts([
      `Qual o prazo ou condição central referenciada nesta seção? (Pág. ${currentPage})`,
      `Como a banca examinadora costuma formular cascas de banana neste tópico?`
    ]);
  };

  const pageHighlights = highlights.filter(h => h.page_number === currentPage);
  const ai = material.ai_knowledge;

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
            <div className="flex items-center gap-2 truncate max-w-md">
              <span className="text-xs font-black text-[var(--notion-text)] truncate">
                {material.title}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-bold shrink-0">
                {material.subject}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiSidebar(!showAiSidebar)}
              className="px-3 py-1.5 rounded-xl bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-xs font-bold text-[var(--notion-text)] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--notion-accent)]" />
              <span>{showAiSidebar ? 'Ocultar Cérebro IA' : 'Cérebro IA (ConcursaAI)'}</span>
            </button>
          </div>
        </div>

        {/* Visualizador de Páginas Estilo Livro com Canvas */}
        <div 
          className="flex-1 overflow-auto flex items-start justify-center p-8 bg-[#EFEFED] dark:bg-[#0D0D0E] relative"
          onMouseUp={handleMouseUp}
        >
          
          {/* Card Livro Aberto com Sombra Suave */}
          <div className="relative bg-white shadow-2xl rounded-xl p-2 border border-black/5 dark:border-white/5 transition-all">
            
            <canvas ref={canvasRef} className="block rounded shadow-xs" />
            
            {/* Camada de Texto Interativa */}
            <div 
              ref={textLayerRef} 
              className="absolute top-2 left-2 textLayer pointer-events-auto select-text" 
            />

            {/* Grifos Ópticos */}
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

          {/* HUD Flutuante com Cores e Botão IA */}
          {hudPosition && selectedText && (
            <div 
              className="absolute z-50 transform -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181B] text-white shadow-2xl border border-zinc-700 animate-in fade-in zoom-in-95 duration-150"
              style={{ left: `${hudPosition.x}px`, top: `${hudPosition.y}px` }}
            >
              <div className="p-1 text-zinc-400">
                <MousePointer className="w-3.5 h-3.5" />
              </div>

              <div className="h-3.5 w-px bg-zinc-700 mx-0.5" />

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

              <button 
                type="button"
                onClick={() => handleAskTutor('lite')}
                className="px-2.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer"
                title="Consultar Mentor IA"
              >
                <Sparkles className="w-3 h-3" />
                <span>Explicar com IA</span>
              </button>
            </div>
          )}

        </div>

        {/* Barra Inferior Flutuante */}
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
        </div>

      </div>

      {/* ============================================================ */}
      {/* GAVETA LATERAL DIREITA: CÉREBRO IA DO PDF (CONCURSA AI)      */}
      {/* ============================================================ */}
      {showAiSidebar && (
        <aside className="fixed inset-y-0 right-0 w-full sm:w-96 md:relative md:w-96 bg-[var(--notion-surface)] border-l border-[var(--notion-border)] flex flex-col justify-between p-4 shrink-0 z-40 transition-all shadow-2xl md:shadow-none animate-in slide-in-from-right-4 duration-200">
          
          {/* Topo com Seletor de 3 Abas Inteligentes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--notion-border-subtle)] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🧠</span>
                <span className="text-xs font-black tracking-tight text-[var(--notion-text)] font-mono uppercase">
                  Cérebro IA do Documento
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowAiSidebar(false)}
                className="p-1 rounded hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] cursor-pointer"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            </div>

            {/* Abas */}
            <div className="flex p-1 bg-[var(--notion-card)] rounded-xl border border-[var(--notion-border-subtle)]">
              <button
                type="button"
                onClick={() => setSidebarTab('chat')}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  sidebarTab === 'chat'
                    ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                    : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                }`}
              >
                <MessageSquare className="w-3 h-3" />
                <span>Chat PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('traps')}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  sidebarTab === 'traps'
                    ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                    : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                }`}
              >
                <span>⚠️ Pegadinhas</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('topics')}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  sidebarTab === 'topics'
                    ? 'bg-[var(--notion-accent)] text-white shadow-xs'
                    : 'text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)]'
                }`}
              >
                <span>📑 Tópicos</span>
              </button>
            </div>
          </div>

          {/* ========================================================== */}
          {/* CONTEÚDO DA ABA 1: CHAT COM O PDF                          */}
          {/* ========================================================== */}
          {sidebarTab === 'chat' && (
            <div className="flex-1 flex flex-col justify-between my-3 overflow-hidden space-y-3">
              
              {/* Histórico de Conversa */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3 rounded-2xl text-xs space-y-1.5 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[var(--notion-accent)] text-white ml-6 font-semibold'
                        : 'bg-[var(--notion-card)] border border-[var(--notion-border)] text-[var(--notion-text)] mr-2'
                    }`}
                  >
                    <div className="whitespace-pre-line text-[11px]">
                      {msg.text}
                    </div>

                    {msg.citations && msg.citations.length > 0 && (
                      <div className="pt-1 border-t border-black/10 dark:border-white/10 text-[10px] font-mono opacity-85">
                        📌 Encontrado na(s) página(s): {msg.citations.map(c => c.page).join(', ')}
                      </div>
                    )}
                  </div>
                ))}

                {chatLoading && (
                  <div className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-accent)] font-mono animate-pulse flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Consultando conteúdo da apostila...</span>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Botões de Ação Rápida */}
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => handleSendChatMessage(`Resuma os pontos vitais da página ${currentPage}`)}
                    className="text-[10px] px-2 py-1 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
                  >
                    📝 Resumir pág. {currentPage}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSendChatMessage('Quais são as pegadinhas clássicas da FGV sobre esta apostila?')}
                    className="text-[10px] px-2 py-1 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
                  >
                    ⚠️ Pegadinhas FGV
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSendChatMessage('Gere um mnemônico para eu memorizar as regras deste PDF')}
                    className="text-[10px] px-2 py-1 rounded-lg bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] border border-[var(--notion-border)] text-[var(--notion-text-secondary)] hover:text-[var(--notion-text)] transition-colors cursor-pointer"
                  >
                    🧠 Mnemônico
                  </button>
                </div>

                {/* Input de Chat */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChatMessage();
                  }}
                  className="flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Pergunte qualquer coisa sobre o PDF..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-[var(--notion-accent)]"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || chatLoading}
                    className="p-2 rounded-xl bg-[var(--notion-accent)] text-white disabled:opacity-40 cursor-pointer shadow-xs"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* CONTEÚDO DA ABA 2: RADAR DE PEGADINHAS                     */}
          {/* ========================================================== */}
          {sidebarTab === 'traps' && (
            <div className="flex-1 my-3 overflow-y-auto space-y-3 pr-1">
              <div className="text-[11px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                Armadilhas Mapeadas pela IA no Documento
              </div>

              {ai?.banca_traps && ai.banca_traps.length > 0 ? (
                ai.banca_traps.map((t, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-1.5 text-xs">
                    <div className="font-bold text-amber-500 flex items-center gap-1">
                      <span>⚠️ {t.topic}</span>
                    </div>
                    <div className="text-[11px] text-[var(--notion-text)] leading-relaxed">
                      {t.trap_description}
                    </div>
                    <div className="p-2 rounded-lg bg-[var(--notion-badge-bg)] text-[10px] text-[var(--notion-accent)] font-semibold">
                      💡 Dica de Ouro: {t.tip}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-xl bg-[var(--notion-card)] text-xs text-[var(--notion-text-secondary)] text-center">
                  Nenhuma armadilha crítica detectada no momento.
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* CONTEÚDO DA ABA 3: MATRIZ & TÓPICOS DO EDITAL              */}
          {/* ========================================================== */}
          {sidebarTab === 'topics' && (
            <div className="flex-1 my-3 overflow-y-auto space-y-3 pr-1">
              <div className="text-[11px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                Tópicos do Edital & Lei Seca
              </div>

              {/* Tópicos */}
              <div className="space-y-2">
                {ai?.topics?.map((tp, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[var(--notion-card)] border border-[var(--notion-border)] space-y-1 text-xs">
                    <div className="font-bold text-[var(--notion-text)] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--notion-accent)]" />
                      <span>{tp.title}</span>
                    </div>
                    <div className="text-[11px] text-[var(--notion-text-secondary)]">
                      {tp.description}
                    </div>
                  </div>
                ))}
              </div>

              {/* Referências de Lei Seca */}
              {ai?.legal_references && ai.legal_references.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[var(--notion-border-subtle)]">
                  <div className="text-[10px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                    Artigos & Súmulas Citadas
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {ai.legal_references.map((ref, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--notion-badge-bg)] text-[var(--notion-accent)] font-semibold">
                        {ref}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Grifos Salvos */}
              {pageHighlights.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[var(--notion-border-subtle)]">
                  <div className="text-[10px] font-mono font-bold text-[var(--notion-text-muted)] uppercase">
                    Grifos na Pág. {currentPage} ({pageHighlights.length})
                  </div>
                  {pageHighlights.map(h => (
                    <div key={h.id} className="p-2 rounded-lg bg-[var(--notion-card)] text-[10px] flex items-center justify-between">
                      <span className="truncate pr-2 text-[var(--notion-text)]">{h.text}</span>
                      <button
                        type="button"
                        onClick={() => api.deleteHighlight(h.id).then(loadHighlights)}
                        className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Rodapé da Gaveta com Status ConcursaAI */}
          <div className="pt-3 border-t border-[var(--notion-border)] flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>ConcursaAI Engine</span>
            </span>
            <span>{material.totalPages || totalPages} páginas</span>
          </div>

        </aside>
      )}

    </div>
  );
};
