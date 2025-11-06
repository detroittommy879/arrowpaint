import { ArrowPaintElement } from '../types/types';
import { useThemeStore } from '../state/themeStore';

interface ArrowProps {
  element: ArrowPaintElement;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onMouseMove: (e: React.MouseEvent, id: string) => void;
  onMouseUp: (e: React.MouseEvent, id: string) => void;
}

export const Arrow: React.FC<ArrowProps> = ({
  element,
  isSelected,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}) => {
  const { colors } = useThemeStore();

  if (!element.points || element.points.length < 2) {
    return null;
  }

  const pathData = element.points
    .map((point, index) => (index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`))
    .join(' ');

  const selectionStyle: React.CSSProperties = {
    stroke: colors.selection,
    strokeWidth: 2,
    strokeDasharray: '5,5',
    animation: 'dash 1s linear infinite',
    filter: `drop-shadow(0 0 4px ${colors.selection})`,
    pointerEvents: 'none',
  };

  return (
    <g>
      <defs>
        <marker
          id={`arrowhead-${element.id}`}
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3, 0 6"
            fill={element.style.strokeColor}
          />
        </marker>
      </defs>
      <path
        d={pathData}
        fill="none"
        stroke={element.style.strokeColor}
        strokeWidth={element.style.strokeWidth}
        strokeDasharray={
          element.style.strokeStyle === 'dashed'
            ? '10,5'
            : element.style.strokeStyle === 'dotted'
            ? '2,5'
            : 'none'
        }
        opacity={element.style.opacity}
        markerEnd={`url(#arrowhead-${element.id})`}
        style={{
          cursor: 'move',
          transition: 'filter 0.2s, stroke 0.2s',
          filter: isSelected ? `drop-shadow(0 0 8px ${colors.selection})` : 'none',
        }}
        onMouseDown={(e) => onMouseDown(e, element.id)}
        onMouseMove={(e) => onMouseMove(e, element.id)}
        onMouseUp={(e) => onMouseUp(e, element.id)}
      />
      {isSelected && (
        <>
          <path
            d={pathData}
            style={selectionStyle}
          />
          {element.points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={6}
              fill={colors.background}
              stroke={colors.selection}
              strokeWidth={2}
              style={{
                filter: `drop-shadow(0 0 2px ${colors.selection})`,
              }}
              pointerEvents="none"
            />
          ))}
        </>
      )}
    </g>
  );
};
