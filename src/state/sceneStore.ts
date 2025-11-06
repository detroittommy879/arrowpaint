import { create } from 'zustand';
import { ArrowPaintElement, Tool, ArrowPaintScene } from '../types/types';

interface SceneStore {
  elements: ArrowPaintElement[];
  selectedElementId?: string;
  activeTool: Tool;
  history: ArrowPaintScene[];
  historyStep: number;

  addElement: (element: ArrowPaintElement) => void;
  updateElement: (id: string, updates: Partial<ArrowPaintElement>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id?: string) => void;
  setActiveTool: (tool: Tool) => void;
  getElementById: (id: string) => ArrowPaintElement | undefined;
  saveToHistory: () => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
}

const createDefaultElement = (type: ArrowPaintElement['type']): ArrowPaintElement => {
  const baseElement = {
    id: crypto.randomUUID(),
    type,
    x: 100,
    y: 100,
    width: 100,
    height: 100,
    rotation: 0,
    zIndex: 0,
    style: {
      strokeColor: '#000000',
      backgroundColor: 'transparent',
      strokeWidth: 2,
      strokeStyle: 'solid' as const,
      cornerRadius: 0,
      opacity: 1,
    },
  };

  if (type === 'arrow') {
    return {
      ...baseElement,
      points: [
        { x: 100, y: 100 },
        { x: 200, y: 200 },
      ],
    };
  }

  if (type === 'text') {
    return {
      ...baseElement,
      width: 150,
      height: 40,
      defaultText: 'Text',
      textKey: `text.${crypto.randomUUID()}`,
      font: {
        family: 'Arial',
        size: 16,
      },
    };
  }

  return baseElement;
};

export const useSceneStore = create<SceneStore>((set, get) => ({
  elements: [],
  selectedElementId: undefined,
  activeTool: 'select',
  history: [],
  historyStep: -1,

  addElement: (element) => {
    set((state) => {
      const newState = {
        ...state,
        elements: [...state.elements, element],
        selectedElementId: element.id,
      };
      return newState;
    });
    get().saveToHistory();
  },

  updateElement: (id, updates) => {
    set((state) => {
      const newState = {
        ...state,
        elements: state.elements.map((el) =>
          el.id === id ? { ...el, ...updates } : el
        ),
      };
      return newState;
    });
    get().saveToHistory();
  },

  deleteElement: (id) => {
    set((state) => {
      const newState = {
        ...state,
        elements: state.elements.filter((el) => el.id !== id),
        selectedElementId: state.selectedElementId === id ? undefined : state.selectedElementId,
      };
      return newState;
    });
    get().saveToHistory();
  },

  selectElement: (id) => {
    set({ selectedElementId: id });
  },

  setActiveTool: (tool) => {
    set({ activeTool: tool });
  },

  getElementById: (id) => {
    return get().elements.find((el) => el.id === id);
  },

  saveToHistory: () => {
    const state = get();
    const scene: ArrowPaintScene = {
      elements: state.elements,
      selectedElementId: state.selectedElementId,
      activeTool: state.activeTool,
    };

    const newHistory = state.history.slice(0, state.historyStep + 1);
    newHistory.push(scene);

    set({
      history: newHistory,
      historyStep: newHistory.length - 1,
    });
  },

  undo: () => {
    const { historyStep, history } = get();
    if (historyStep > 0) {
      const newStep = historyStep - 1;
      const prevState = history[newStep];
      set({
        elements: prevState.elements,
        selectedElementId: prevState.selectedElementId,
        activeTool: prevState.activeTool,
        historyStep: newStep,
      });
    }
  },

  redo: () => {
    const { historyStep, history } = get();
    if (historyStep < history.length - 1) {
      const newStep = historyStep + 1;
      const nextState = history[newStep];
      set({
        elements: nextState.elements,
        selectedElementId: nextState.selectedElementId,
        activeTool: nextState.activeTool,
        historyStep: newStep,
      });
    }
  },

  clear: () => {
    set({
      elements: [],
      selectedElementId: undefined,
      activeTool: 'select',
      history: [],
      historyStep: -1,
    });
  },
}));

export { createDefaultElement };
