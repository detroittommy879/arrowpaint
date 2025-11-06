import { useSceneStore } from '../state/sceneStore';
import { useThemeStore } from '../state/themeStore';
import { Tool } from '../types/types';

export const Toolbar = () => {
  const { activeTool, setActiveTool, undo, redo, clear } = useSceneStore();
  const { colors, toggleTheme, theme } = useThemeStore();

  const tools: { tool: Tool; label: string }[] = [
    { tool: 'select', label: 'Select' },
    { tool: 'rectangle', label: 'Rectangle' },
    { tool: 'ellipse', label: 'Ellipse' },
    { tool: 'diamond', label: 'Diamond' },
    { tool: 'arrow', label: 'Arrow' },
    { tool: 'text', label: 'Text' },
  ];

  const styles = getStyles(colors);

  return (
    <div style={styles.toolbar}>
      <div style={styles.toolGroup}>
        {tools.map(({ tool, label }) => (
          <button
            key={tool}
            onClick={() => setActiveTool(tool)}
            style={{
              ...styles.toolButton,
              ...(activeTool === tool ? styles.activeTool : {}),
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div style={styles.toolGroup}>
        <button onClick={undo} style={styles.toolButton}>
          Undo
        </button>
        <button onClick={redo} style={styles.toolButton}>
          Redo
        </button>
        <button onClick={clear} style={styles.toolButton}>
          Clear
        </button>
        <button onClick={toggleTheme} style={styles.themeButton} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
    </div>
  );
};

function getStyles(colors: ReturnType<typeof useThemeStore.getState>['colors']) {
  return {
    toolbar: {
      display: 'flex',
      gap: '10px',
      padding: '10px',
      backgroundColor: colors.toolbar,
      borderBottom: `2px solid ${colors.border}`,
      alignItems: 'center',
    },
    toolGroup: {
      display: 'flex',
      gap: '5px',
    },
    toolButton: {
      padding: '8px 16px',
      backgroundColor: colors.surface,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: colors.surfaceSecondary,
      },
    } as React.CSSProperties,
    activeTool: {
      backgroundColor: colors.accent,
      color: 'white',
    } as React.CSSProperties,
    themeButton: {
      padding: '8px 12px',
      backgroundColor: colors.surface,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '18px',
      transition: 'all 0.2s',
      ':hover': {
        backgroundColor: colors.surfaceSecondary,
      },
    } as React.CSSProperties,
  };
}
