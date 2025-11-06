import { useSceneStore } from '../state/sceneStore';
import { useThemeStore } from '../state/themeStore';

export const PropertiesPanel = () => {
  const { selectedElementId, getElementById, updateElement, deleteElement } = useSceneStore();
  const { colors } = useThemeStore();
  const element = selectedElementId ? getElementById(selectedElementId) : null;

  const styles = getStyles(colors);

  if (!element) {
    return (
      <div style={styles.panel}>
        <h3 style={styles.title}>Properties</h3>
        <p style={styles.empty}>No element selected</p>
      </div>
    );
  }

  const handleStyleChange = (key: string, value: any) => {
    updateElement(element.id, {
      style: {
        ...element.style,
        [key]: value,
      },
    });
  };

  const handlePositionChange = (key: string, value: number) => {
    updateElement(element.id, { [key]: value });
  };

  const handleSizeChange = (key: string, value: number) => {
    updateElement(element.id, { [key]: value });
  };

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Properties</h3>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Position</h4>
        <div style={styles.row}>
          <label style={styles.label}>X:</label>
          <input
            type="number"
            value={Math.round(element.x)}
            onChange={(e) => handlePositionChange('x', parseFloat(e.target.value))}
            style={styles.input}
          />
        </div>
        <div style={styles.row}>
          <label style={styles.label}>Y:</label>
          <input
            type="number"
            value={Math.round(element.y)}
            onChange={(e) => handlePositionChange('y', parseFloat(e.target.value))}
            style={styles.input}
          />
        </div>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Size</h4>
        <div style={styles.row}>
          <label style={styles.label}>Width:</label>
          <input
            type="number"
            value={Math.round(element.width)}
            onChange={(e) => handleSizeChange('width', parseFloat(e.target.value))}
            style={styles.input}
          />
        </div>
        <div style={styles.row}>
          <label style={styles.label}>Height:</label>
          <input
            type="number"
            value={Math.round(element.height)}
            onChange={(e) => handleSizeChange('height', parseFloat(e.target.value))}
            style={styles.input}
          />
        </div>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Style</h4>
        <div style={styles.row}>
          <label style={styles.label}>Stroke:</label>
          <input
            type="color"
            value={element.style.strokeColor}
            onChange={(e) => handleStyleChange('strokeColor', e.target.value)}
            style={styles.colorInput}
          />
        </div>
        {element.type !== 'arrow' && element.type !== 'text' && (
          <div style={styles.row}>
            <label style={styles.label}>Fill:</label>
            <input
              type="color"
              value={element.style.backgroundColor === 'transparent' ? '#ffffff' : element.style.backgroundColor}
              onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
              style={styles.colorInput}
            />
          </div>
        )}
        <div style={styles.row}>
          <label style={styles.label}>Width:</label>
          <input
            type="number"
            min="0"
            max="20"
            value={element.style.strokeWidth}
            onChange={(e) => handleStyleChange('strokeWidth', parseFloat(e.target.value))}
            style={styles.input}
          />
        </div>
        <div style={styles.row}>
          <label style={styles.label}>Style:</label>
          <select
            value={element.style.strokeStyle}
            onChange={(e) => handleStyleChange('strokeStyle', e.target.value)}
            style={styles.select}
          >
            <option value="solid">Solid</option>
            <option value="dashed">Dashed</option>
            <option value="dotted">Dotted</option>
          </select>
        </div>
        {element.type === 'rectangle' && (
          <div style={styles.row}>
            <label style={styles.label}>Radius:</label>
            <input
              type="number"
              min="0"
              max="50"
              value={element.style.cornerRadius}
              onChange={(e) => handleStyleChange('cornerRadius', parseFloat(e.target.value))}
              style={styles.input}
            />
          </div>
        )}
        <div style={styles.row}>
          <label style={styles.label}>Opacity:</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={element.style.opacity}
            onChange={(e) => handleStyleChange('opacity', parseFloat(e.target.value))}
            style={styles.slider}
          />
          <span style={styles.value}>{element.style.opacity}</span>
        </div>
      </div>

      {element.type === 'text' && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>Text</h4>
          <div style={styles.row}>
            <label style={styles.label}>Size:</label>
            <input
              type="number"
              min="8"
              max="72"
              value={element.font?.size || 16}
              onChange={(e) =>
                updateElement(element.id, {
                  font: { ...element.font, size: parseInt(e.target.value), family: element.font?.family || 'Arial' },
                })
              }
              style={styles.input}
            />
          </div>
        </div>
      )}

      <button onClick={() => deleteElement(element.id)} style={styles.deleteButton}>
        Delete Element
      </button>
    </div>
  );
};

function getStyles(colors: ReturnType<typeof useThemeStore.getState>['colors']) {
  return {
    panel: {
      width: '250px',
      backgroundColor: colors.surface,
      padding: '15px',
      borderLeft: `2px solid ${colors.border}`,
      overflow: 'auto',
    },
    title: {
      margin: '0 0 15px 0',
      fontSize: '18px',
      fontWeight: 'bold',
      color: colors.text,
    },
    empty: {
      color: colors.textSecondary,
      fontStyle: 'italic',
    },
    section: {
      marginBottom: '20px',
    },
    sectionTitle: {
      margin: '0 0 10px 0',
      fontSize: '14px',
      fontWeight: 'bold',
      color: colors.text,
    },
    row: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '8px',
      gap: '8px',
    },
    label: {
      minWidth: '60px',
      fontSize: '13px',
      color: colors.text,
    },
    input: {
      flex: 1,
      padding: '4px 8px',
      border: `1px solid ${colors.border}`,
      borderRadius: '3px',
      fontSize: '13px',
      backgroundColor: colors.background,
      color: colors.text,
    } as React.CSSProperties,
    select: {
      flex: 1,
      padding: '4px 8px',
      border: `1px solid ${colors.border}`,
      borderRadius: '3px',
      fontSize: '13px',
      backgroundColor: colors.background,
      color: colors.text,
    } as React.CSSProperties,
    colorInput: {
      width: '50px',
      height: '30px',
      border: `1px solid ${colors.border}`,
      borderRadius: '3px',
      cursor: 'pointer',
    },
    slider: {
      flex: 1,
    },
    value: {
      minWidth: '30px',
      fontSize: '13px',
      textAlign: 'right' as const,
      color: colors.text,
    },
    deleteButton: {
      width: '100%',
      padding: '8px',
      backgroundColor: colors.danger,
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
    },
  };
}
