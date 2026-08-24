import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Dumbbell, 
  RotateCcw, 
  Crosshair 
} from 'lucide-react';
import { PillarType } from '../types';

interface MobileBottomNavProps {
  currentPillar: PillarType;
  onSelectPillar: (p: PillarType) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPillar,
  onSelectPillar
}) => {
  const items = [
    { id: 'workspace' as PillarType, label: 'Workspace', icon: LayoutDashboard },
    { id: 'estudo' as PillarType, label: 'Estudo', icon: BookOpen },
    { id: 'treino' as PillarType, label: 'Treino', icon: Dumbbell },
    { id: 'revisao' as PillarType, label: 'Revisão', icon: RotateCcw },
    { id: 'estrategia' as PillarType, label: 'Estratégia', icon: Crosshair },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--notion-surface)] border-t border-[var(--notion-border)] flex items-center justify-around px-2 z-40 shadow-lg">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentPillar === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPillar(item.id)}
            className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
              isActive
                ? 'text-emerald-500 font-bold'
                : 'text-[var(--notion-text-muted)] hover:text-[var(--notion-text)]'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
