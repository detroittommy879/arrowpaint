import { useGridStore } from '../state/gridStore';
import { useThemeStore } from '../state/themeStore';

interface GridProps {
  width: number;
  height: number;
  viewport: { x: number; y: number; zoom: number };
}

export const Grid: React.FC<GridProps> = ({ width, height, viewport }) => {
  const { enabled, size } = useGridStore();
  const { colors } = useThemeStore();

  if (!enabled) return null;

  const scaledSize = size * viewport.zoom;
  const offsetX = viewport.x % scaledSize;
  const offsetY = viewport.y % scaledSize;

  const lines = [];
  const viewWidth = width / viewport.zoom;
  const viewHeight = height / viewport.zoom;

  for (let x = -offsetX; x < width; x += scaledSize) {
    lines.push(
      <line
        key={`v-${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={height}
        stroke={colors.border}
        strokeWidth={1}
        opacity={0.4}
        pointerEvents="none"
      />
    );
  }

  for (let y = -offsetY; y < height; y += scaledSize) {
    lines.push(
      <line
        key={`h-${y}`}
        x1={0}
        y1={y}
        x2={width}
        y2={y}
        stroke={colors.border}
        strokeWidth={1}
        opacity={0.4}
        pointerEvents="none"
      />
    );
  }

  return <g>{lines}</g>;
};
