import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Clock, FileText, ArrowRight, Folder } from 'lucide-react';
import { MaterialItem } from '../../types';
import { api } from '../../api/client';
import { ImmersivePdfReader } from './ImmersivePdfReader';

export const EstudoHub: React.FC<{ onRefreshUser?: () => void }> = ({ onRefreshUser }) => {
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api.getMaterials().then((res) => {
      if (res && res.materials) setMaterials(res.materials);
      setLoading(false);
    });
  }, []);

  if (selectedMaterial) {
    return (
      <ImmersivePdfReader
        material={selectedMaterial}
        onRefreshUser={onRefreshUser || (() => {})}
        onBack={() => {
          setSelectedMaterial(null);
          // Recarrega materiais atualizados
          api.getMaterials().then((r) => r && setMaterials(r.materials));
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
    <div className="h-full flex flex-col p-6 max-w-6xl mx-auto overflow-y-auto space-y-6 animate-fade-in">
      
      {/* 1. Header do Pilar 1 */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Pilar 1 // Estudo & Doutrina Digital</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-[var(--notion-text)]">
          Biblioteca de Apostilas & PDFs
        </h1>
        <p className="text-xs text-[var(--notion-text-secondary)]">
          Seu acervo completo de PDFs sincronizados localmente no SQLite. Leitura imersiva com grifos ópticos e Mentor IA sob demanda.
        </p>
      </div>

      {/* 2. Barra de Busca */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--notion-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar apostila ou matéria no acervo local..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-[var(--notion-surface)] border border-[var(--notion-border)] text-xs text-[var(--notion-text)] placeholder:text-[var(--notion-text-muted)] focus:outline-none focus:border-amber-500 transition-colors"
        />
      </div>

      {/* 3. Grid de Apostilas em Blocos Notion */}
      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-[var(--notion-text-muted)]">
          Indexando acervo de apostilas locais...
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center text-xs text-[var(--notion-text-muted)]">
          Nenhuma apostila encontrada para "{search}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((mat) => {
            const pct = Math.round(((mat.currentPage || 1) / (mat.totalPages || 45)) * 100);
            return (
              <div
                key={mat.id}
                onClick={() => setSelectedMaterial(mat)}
                className="p-4 rounded-xl bg-[var(--notion-surface)] border border-[var(--notion-border)] hover:border-amber-500/50 transition-all flex flex-col justify-between group cursor-pointer hover:shadow-lg space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span className="px-2 py-0.5 rounded bg-[var(--notion-card)] border border-[var(--notion-border)] text-amber-500 font-bold truncate max-w-[160px]">
                      {mat.subject}
                    </span>
                    <span>Pág. {mat.currentPage || 1}/{mat.totalPages || 45}</span>
                  </div>

                  <h3 className="text-xs font-semibold text-[var(--notion-text)] group-hover:text-amber-500 transition-colors line-clamp-2">
                    {mat.title}
                  </h3>
                </div>

                {/* Barra de Progresso Minimalista */}
                <div className="space-y-1.5 pt-2 border-t border-[var(--notion-border)]">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--notion-text-muted)]">
                    <span>Progresso</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="w-full h-1 bg-[var(--notion-card)] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
