import { create } from 'zustand';

export type Theme = 'dark' | 'light';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceSecondary: string;
  text: string;
  textSecondary: string;
  border: string;
  accent: string;
  accentHover: string;
  danger: string;
  selection: string;
  canvas: string;
  toolbar: string;
}

interface ThemeStore {
  theme: Theme;
  colors: ThemeColors;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: '#ffffff',
  surface: '#ecf0f1',
  surfaceSecondary: '#bdc3c7',
  text: '#2c3e50',
  textSecondary: '#7f8c8d',
  border: '#bdc3c7',
  accent: '#4A90E2',
  accentHover: '#357ABD',
  danger: '#e74c3c',
  selection: '#4A90E2',
  canvas: '#f5f5f5',
  toolbar: '#34495e',
};

const darkColors: ThemeColors = {
  background: '#0a0a0a',
  surface: '#1e1e1e',
  surfaceSecondary: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#b0b0b0',
  border: '#3a3a3a',
  accent: '#5fa8f0',
  accentHover: '#7ab8ff',
  danger: '#ff6b6b',
  selection: '#5fa8f0',
  canvas: '#0f0f0f',
  toolbar: '#0a0a0a',
};

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'dark',
  colors: darkColors,

  setTheme: (theme) => {
    set({
      theme,
      colors: theme === 'dark' ? darkColors : lightColors,
    });
  },

  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      return {
        theme: newTheme,
        colors: newTheme === 'dark' ? darkColors : lightColors,
      };
    });
  },
}));
