import { ArrowPaintElement } from '../types/types';
import { useThemeStore } from '../state/themeStore';

interface RectangleProps {
  element: ArrowPaintElement;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onMouseMove: (e: React.MouseEvent, id: string) => void;
  onMouseUp: (e: React.MouseEvent, id: string) => void;
}

export const Rectangle: React.FC<RectangleProps> = ({
  element,
  isSelected,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}) => {
  const { colors } = useThemeStore();

  const handleSize = 8;
  const halfHandle = handleSize / 2;

  const selectionStyle: React.CSSProperties = {
    fill: 'none',
    stroke: colors.selection,
    strokeWidth: 2,
    strokeDasharray: '5,5',
    animation: 'dash 1s linear infinite',
    filter: `drop-shadow(0 0 4px ${colors.selection})`,
    pointerEvents: 'none',
  };

  const handleStyle: React.CSSProperties = {
    fill: colors.background,
    stroke: colors.selection,
    strokeWidth: 2,
    pointerEvents: 'none',
    filter: `drop-shadow(0 0 2px ${colors.selection})`,
  };

  return (
    <g>
      <rect
        x={element.x}
        y={element.y}
        width={element.width}
        height={element.height}
        fill={element.style.backgroundColor}
        stroke={element.style.strokeColor}
        strokeWidth={element.style.strokeWidth}
        rx={element.style.cornerRadius}
        opacity={element.style.opacity}
        style={{
          cursor: 'move',
          transition: 'filter 0.2s',
          filter: isSelected ? `drop-shadow(0 0 8px ${colors.selection})` : 'none',
        }}
        onMouseDown={(e) => onMouseDown(e, element.id)}
        onMouseMove={(e) => onMouseMove(e, element.id)}
        onMouseUp={(e) => onMouseUp(e, element.id)}
      />
      {isSelected && (
        <>
          <rect
            x={element.x}
            y={element.y}
            width={element.width}
            height={element.height}
            style={selectionStyle}
          />
          <style>
            {`@keyframes dash {
              to {
                stroke-dashoffset: -10;
              }
            }`}
          </style>
          <rect
            x={element.x - halfHandle}
            y={element.y - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x + element.width - halfHandle}
            y={element.y - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x - halfHandle}
            y={element.y + element.height - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x + element.width - halfHandle}
            y={element.y + element.height - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x + element.width / 2 - halfHandle}
            y={element.y - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x + element.width / 2 - halfHandle}
            y={element.y + element.height - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x - halfHandle}
            y={element.y + element.height / 2 - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
          <rect
            x={element.x + element.width - halfHandle}
            y={element.y + element.height / 2 - halfHandle}
            width={handleSize}
            height={handleSize}
            style={handleStyle}
          />
        </>
      )}
    </g>
  );
};
