import { useRef, useState } from 'react';
import { useSceneStore, createDefaultElement } from '../state/sceneStore';
import { useThemeStore } from '../state/themeStore';
import { ArrowPaintElement } from '../types/types';
import { Rectangle } from './Rectangle';
import { Ellipse } from './Ellipse';
import { Diamond } from './Diamond';
import { Arrow } from './Arrow';
import { Text } from './Text';

export const Canvas = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const {
    elements,
    selectedElementId,
    activeTool,
    addElement,
    updateElement,
    selectElement,
    getElementById,
  } = useSceneStore();
  const { colors } = useThemeStore();

  const [isDragging, setIsDragging] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [tempElement, setTempElement] = useState<ArrowPaintElement | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [textValue, setTextValue] = useState('');

  const getMousePosition = (e: React.MouseEvent) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (activeTool === 'select') {
      selectElement(undefined);
      return;
    }

    const pos = getMousePosition(e);
    setStartPos(pos);

    if (activeTool === 'arrow') {
      const newElement = createDefaultElement('arrow');
      newElement.points = [{ x: pos.x, y: pos.y }, { x: pos.x, y: pos.y }];
      setTempElement(newElement);
      setIsDrawing(true);
    } else if (activeTool === 'text') {
      const newElement = createDefaultElement('text');
      newElement.x = pos.x;
      newElement.y = pos.y;
      addElement(newElement);
    } else {
      const newElement = createDefaultElement(activeTool);
      newElement.x = pos.x;
      newElement.y = pos.y;
      setTempElement(newElement);
      setIsDrawing(true);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    const pos = getMousePosition(e);

    if (isDrawing && tempElement) {
      if (activeTool === 'arrow' && tempElement.points) {
        const newPoints = [...tempElement.points];
        newPoints[1] = { x: pos.x, y: pos.y };
        setTempElement({ ...tempElement, points: newPoints });
      } else {
        let newWidth = pos.x - startPos.x;
        let newHeight = pos.y - startPos.y;
        let newX = tempElement.x;
        let newY = tempElement.y;

        if (newWidth < 0) {
          newX = tempElement.x + newWidth;
          newWidth = Math.abs(newWidth);
        }
        if (newHeight < 0) {
          newY = tempElement.y + newHeight;
          newHeight = Math.abs(newHeight);
        }

        setTempElement({
          ...tempElement,
          x: newX,
          y: newY,
          width: newWidth,
          height: newHeight,
        });
      }
    } else if (isDragging && selectedElementId) {
      const element = getElementById(selectedElementId);
      if (element) {
        updateElement(selectedElementId, {
          x: pos.x - dragOffset.x,
          y: pos.y - dragOffset.y,
        });
      }
    }
  };

  const handleCanvasMouseUp = (e: React.MouseEvent) => {
    if (isDrawing && tempElement) {
      addElement(tempElement);
      setTempElement(null);
      setIsDrawing(false);
    }
    setIsDragging(false);
  };

  const handleElementMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const element = getElementById(id);
    if (!element) return;

    selectElement(id);
    const pos = getMousePosition(e);
    setDragOffset({
      x: pos.x - element.x,
      y: pos.y - element.y,
    });
    setIsDragging(true);
  };

  const handleElementMouseMove = (e: React.MouseEvent, id: string) => {
    if (!isDragging) return;
    e.stopPropagation();
  };

  const handleElementMouseUp = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleElementDoubleClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const element = getElementById(id);
    if (element?.type === 'text') {
      setEditingTextId(id);
      setTextValue(element.defaultText || '');
    }
  };

  const handleTextEdit = (e: React.KeyboardEvent<SVGRectElement>) => {
    if (e.key === 'Enter' && editingTextId) {
      updateElement(editingTextId, { defaultText: textValue });
      setEditingTextId(null);
    }
  };

  const renderElement = (element: ArrowPaintElement) => {
    const isSelected = element.id === selectedElementId;
    const commonProps = {
      isSelected,
      onMouseDown: handleElementMouseDown,
      onMouseMove: handleElementMouseMove,
      onMouseUp: handleElementMouseUp,
      onDoubleClick: handleElementDoubleClick,
    };

    switch (element.type) {
      case 'rectangle':
        return <Rectangle key={element.id} element={element} {...commonProps} />;
      case 'ellipse':
        return <Ellipse key={element.id} element={element} {...commonProps} />;
      case 'diamond':
        return <Diamond key={element.id} element={element} {...commonProps} />;
      case 'arrow':
        return <Arrow key={element.id} element={element} {...commonProps} />;
      case 'text':
        return <Text key={element.id} element={element} {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      style={{
        background: colors.canvas,
        cursor: activeTool === 'select' ? 'default' : 'crosshair',
      }}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
    >
      {elements.map(renderElement)}
      {tempElement && renderElement(tempElement)}

      {editingTextId && (
        <foreignObject
          x={getElementById(editingTextId)?.x || 0}
          y={getElementById(editingTextId)?.y || 0}
          width={200}
          height={50}
        >
          <input
            type="text"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            onKeyDown={handleTextEdit}
            onBlur={() => {
              if (editingTextId) {
                updateElement(editingTextId, { defaultText: textValue });
                setEditingTextId(null);
              }
            }}
            autoFocus
            style={{
              fontSize: '16px',
              fontFamily: 'Arial',
              border: `2px solid ${colors.accent}`,
              outline: 'none',
              padding: '4px',
              backgroundColor: colors.background,
              color: colors.text,
            }}
          />
        </foreignObject>
      )}
    </svg>
  );
};
