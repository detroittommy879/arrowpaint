import { useRef, useState, useCallback, useEffect } from 'react';
import { useSceneStore, createDefaultElement } from '../state/sceneStore';
import { useThemeStore } from '../state/themeStore';
import { ArrowPaintElement } from '../types/types';
import { Rectangle } from './Rectangle';
import { Ellipse } from './Ellipse';
import { Diamond } from './Diamond';
import { Arrow } from './Arrow';
import { Text } from './Text';
import { Grid } from './Grid';

interface Viewport {
  x: number;
  y: number;
  zoom: number;
}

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

  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, zoom: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [isDraggingElement, setIsDraggingElement] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [tempElement, setTempElement] = useState<ArrowPaintElement | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [textValue, setTextValue] = useState('');

  const screenToWorld = useCallback((screenX: number, screenY: number) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: (screenX - rect.left - viewport.x) / viewport.zoom,
      y: (screenY - rect.top - viewport.y) / viewport.zoom,
    };
  }, [viewport]);

  const canvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && (e as any).spaceKey)) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - viewport.x, y: e.clientY - viewport.y });
      return;
    }

    if (activeTool === 'select') {
      selectElement(undefined);
      return;
    }

    const pos = screenToWorld(e.clientX, e.clientY);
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
  }, [activeTool, viewport, screenToWorld, addElement, selectElement]);

  const canvasMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      setViewport(v => ({
        ...v,
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      }));
      return;
    }

    const pos = screenToWorld(e.clientX, e.clientY);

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
    } else if (isDraggingElement && selectedElementId) {
      const element = getElementById(selectedElementId);
      if (element) {
        updateElement(selectedElementId, {
          x: pos.x - dragOffset.x,
          y: pos.y - dragOffset.y,
        });
      }
    }
  }, [isPanning, panStart, isDrawing, tempElement, activeTool, startPos, isDraggingElement, selectedElementId, dragOffset, screenToWorld, getElementById, updateElement]);

  const canvasMouseUp = useCallback(() => {
    if (isPanning) {
      setIsPanning(false);
    }
    if (isDrawing && tempElement) {
      addElement(tempElement);
      setTempElement(null);
      setIsDrawing(false);
    }
    setIsDraggingElement(false);
  }, [isPanning, isDrawing, tempElement, addElement]);

  const canvasWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setViewport(v => ({
      ...v,
      zoom: Math.max(0.1, Math.min(5, v.zoom * delta)),
    }));
  }, []);

  const elementMouseDown = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const element = getElementById(id);
    if (!element) return;

    selectElement(id);
    const pos = screenToWorld(e.clientX, e.clientY);
    setDragOffset({
      x: pos.x - element.x,
      y: pos.y - element.y,
    });
    setIsDraggingElement(true);
  }, [getElementById, selectElement, screenToWorld]);

  const elementMouseMove = useCallback((e: React.MouseEvent, _id: string) => {
    if (!isDraggingElement) return;
    e.stopPropagation();
  }, [isDraggingElement]);

  const elementMouseUp = useCallback((e: React.MouseEvent, _id: string) => {
    // Only stop propagation when not drawing (i.e., when selecting/dragging existing elements)
    if (!isDrawing) {
      e.stopPropagation();
    }
    setIsDraggingElement(false);
  }, [isDrawing]);

  const elementDoubleClick = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const element = getElementById(id);
    if (element?.type === 'text') {
      selectElement(id);
      setEditingTextId(id);
      setTextValue(element.defaultText || '');
    }
  }, [getElementById, selectElement]);

  const handleTextEdit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && editingTextId) {
      updateElement(editingTextId, { defaultText: textValue });
      setEditingTextId(null);
    }
  };

  const renderElement = (element: ArrowPaintElement) => {
    const isSelected = element.id === selectedElementId;
    const commonProps = {
      isSelected,
      onMouseDown: elementMouseDown,
      onMouseMove: elementMouseMove,
      onMouseUp: elementMouseUp,
      onDoubleClick: elementDoubleClick,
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' && !(e as any).spaceKey) {
        (e as any).spaceKey = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        (e as any).spaceKey = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      style={{
        background: colors.canvas,
        cursor: isPanning ? 'grabbing' : activeTool === 'select' ? 'default' : 'crosshair',
        touchAction: 'none',
      }}
      onMouseDown={canvasMouseDown}
      onMouseMove={canvasMouseMove}
      onMouseUp={canvasMouseUp}
      onWheel={canvasWheel}
      tabIndex={0}
      aria-label="Drawing canvas. Use mouse wheel to zoom, middle mouse button or hold space to pan."
    >
      <g transform={`translate(${viewport.x}, ${viewport.y}) scale(${viewport.zoom})`}>
        <Grid width={10000} height={10000} viewport={viewport} />
        {elements.map(renderElement)}
        {tempElement && renderElement(tempElement)}
      </g>

      {editingTextId && (
        <foreignObject
          x={(getElementById(editingTextId)?.x || 0) * viewport.zoom + viewport.x}
          y={(getElementById(editingTextId)?.y || 0) * viewport.zoom + viewport.y}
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
              fontSize: `${16 * viewport.zoom}px`,
              fontFamily: 'Noto Sans, Arial, sans-serif',
              border: `2px solid ${colors.accent}`,
              outline: 'none',
              padding: '4px',
              backgroundColor: colors.background,
              color: colors.text,
              width: '100%',
              height: '100%',
            }}
          />
        </foreignObject>
      )}

      <text
        x={20}
        y={30}
        fontSize="14"
        fill={colors.textSecondary}
        style={{ userSelect: 'none' }}
      >
        Zoom: {Math.round(viewport.zoom * 100)}%
      </text>
    </svg>
  );
};
