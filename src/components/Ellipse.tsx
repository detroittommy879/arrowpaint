import { ArrowPaintElement } from '../types/types';
import { useThemeStore } from '../state/themeStore';

interface EllipseProps {
  element: ArrowPaintElement;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onMouseMove: (e: React.MouseEvent, id: string) => void;
  onMouseUp: (e: React.MouseEvent, id: string) => void;
}

export const Ellipse: React.FC<EllipseProps> = ({
  element,
  isSelected,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}) => {
  const { colors } = useThemeStore();
  const cx = element.x + element.width / 2;
  const cy = element.y + element.height / 2;
  const rx = element.width / 2;
  const ry = element.height / 2;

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
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={element.style.backgroundColor}
        stroke={element.style.strokeColor}
        strokeWidth={element.style.strokeWidth}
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
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            style={selectionStyle}
          />
          <circle cx={cx - rx} cy={cy} r={halfHandle} style={handleStyle} />
          <circle cx={cx + rx} cy={cy} r={halfHandle} style={handleStyle} />
          <circle cx={cx} cy={cy - ry} r={halfHandle} style={handleStyle} />
          <circle cx={cx} cy={cy + ry} r={halfHandle} style={handleStyle} />
        </>
      )}
    </g>
  );
};
