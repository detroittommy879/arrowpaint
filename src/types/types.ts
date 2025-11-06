export type ElementType = 'rectangle' | 'ellipse' | 'diamond' | 'arrow' | 'text';

export interface ArrowPaintStyle {
  strokeColor: string;
  backgroundColor: string;
  strokeWidth: number;
  strokeStyle: 'solid' | 'dashed' | 'dotted';
  cornerRadius: number;
  opacity: number;
}

export interface FontConfig {
  family: string;
  size: number;
}

export interface AnimationConfig {
  type: 'none' | 'marching-ants' | 'color-cycle';
  speed?: number;
  direction?: 'forward' | 'backward';
  colorCycle?: string[];
}

export interface ArrowPaintElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  style: ArrowPaintStyle;
  textKey?: string;
  defaultText?: string;
  font?: FontConfig;
  animation?: AnimationConfig;
  points?: { x: number; y: number }[];
}

export interface ArrowPaintScene {
  elements: ArrowPaintElement[];
  selectedElementId?: string;
  activeTool: Tool;
}

export type Tool = 'select' | 'rectangle' | 'ellipse' | 'diamond' | 'arrow' | 'text';

export interface ViewTextElement {
  textKey: string;
  defaultText: string;
  font: FontConfig;
}

export type Translations = Record<string, string>;
