import { create } from 'zustand';

export type HeaderActionIcon = 'plus' | 'more' | 'filter' | 'dice';

export type HeaderAction = {
  label: string;
  icon?: HeaderActionIcon;
  onClick: () => void;
  disabled?: boolean;
  // Contador no canto do botão (ex.: filtros ativos); some quando 0.
  badge?: number;
};

type HeaderActionStore = {
  action: HeaderAction | null;
  setAction: (action: HeaderAction | null) => void;
};

export const useHeaderActionStore = create<HeaderActionStore>((set) => ({
  action: null,
  setAction: (action) => set({ action }),
}));
