import { ArrowPaintElement } from '../types/types';
import { useThemeStore } from '../state/themeStore';

interface TextProps {
  element: ArrowPaintElement;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onMouseMove: (e: React.MouseEvent, id: string) => void;
  onMouseUp: (e: React.MouseEvent, id: string) => void;
  onDoubleClick: (e: React.MouseEvent, id: string) => void;
}

export const Text: React.FC<TextProps> = ({
  element,
  isSelected,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onDoubleClick,
}) => {
  const { colors } = useThemeStore();
  const fontSize = element.font?.size || 16;
  const textWidth = (element.defaultText?.length || 4) * fontSize * 0.6;
  const textHeight = fontSize;

  const selectionStyle: React.CSSProperties = {
    fill: 'none',
    stroke: colors.selection,
    strokeWidth: 2,
    strokeDasharray: '5,5',
    animation: 'dash 1s linear infinite',
    filter: `drop-shadow(0 0 4px ${colors.selection})`,
    pointerEvents: 'none',
  };

  return (
    <g>
      <text
        x={element.x}
        y={element.y}
        fontFamily={element.font?.family || 'Arial'}
        fontSize={fontSize}
        fill={element.style.strokeColor}
        opacity={element.style.opacity}
        style={{
          cursor: 'move',
          userSelect: 'none',
          transition: 'filter 0.2s',
          filter: isSelected ? `drop-shadow(0 0 8px ${colors.selection})` : 'none',
        }}
        onMouseDown={(e) => onMouseDown(e, element.id)}
        onMouseMove={(e) => onMouseMove(e, element.id)}
        onMouseUp={(e) => onMouseUp(e, element.id)}
        onDoubleClick={(e) => onDoubleClick(e, element.id)}
      >
        {element.defaultText || 'Text'}
      </text>
      {isSelected && (
        <>
          <rect
            x={element.x - 2}
            y={element.y - textHeight - 2}
            width={textWidth + 4}
            height={textHeight + 4}
            style={selectionStyle}
          />
        </>
      )}
    </g>
  );
};
