import { create } from 'zustand';

interface GridStore {
  enabled: boolean;
  size: number;
  snapToGrid: boolean;
  color: string;

  setEnabled: (enabled: boolean) => void;
  setSize: (size: number) => void;
  setSnapToGrid: (snap: boolean) => void;
  setColor: (color: string) => void;
}

export const useGridStore = create<GridStore>((set) => ({
  enabled: false,
  size: 20,
  snapToGrid: false,
  color: '#3a3a3a',

  setEnabled: (enabled) => set({ enabled }),
  setSize: (size) => set({ size }),
  setSnapToGrid: (snapToGrid) => set({ snapToGrid }),
  setColor: (color) => set({ color }),
}));
