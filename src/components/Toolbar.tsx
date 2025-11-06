import { useSceneStore } from '../state/sceneStore';
import { useThemeStore } from '../state/themeStore';
import { useTranslation } from 'react-i18next';
import { Tool } from '../types/types';

export const Toolbar = () => {
  const { activeTool, setActiveTool, undo, redo, clear } = useSceneStore();
  const { colors, toggleTheme, theme } = useThemeStore();
  const { t, i18n } = useTranslation();

  const tools: { tool: Tool; label: string }[] = [
    { tool: 'select', label: t('toolbar.select') },
    { tool: 'rectangle', label: t('toolbar.rectangle') },
    { tool: 'ellipse', label: t('toolbar.ellipse') },
    { tool: 'diamond', label: t('toolbar.diamond') },
    { tool: 'arrow', label: t('toolbar.arrow') },
    { tool: 'text', label: t('toolbar.text') },
  ];

  const styles = getStyles(colors);

  return (
    <div style={styles.toolbar} role="toolbar" aria-label="Drawing tools toolbar">
      <div style={styles.toolGroup} role="group" aria-label="Drawing tools">
        {tools.map(({ tool, label }) => (
          <button
            key={tool}
            onClick={() => setActiveTool(tool)}
            style={{
              ...styles.toolButton,
              ...(activeTool === tool ? styles.activeTool : {}),
            }}
            aria-label={`${label} tool`}
            aria-pressed={activeTool === tool}
            title={label}
          >
            {label}
          </button>
        ))}
      </div>
      <div style={styles.toolGroup} role="group" aria-label="Actions">
        <button onClick={undo} style={styles.toolButton} aria-label="Undo last action">
          {t('toolbar.undo')}
        </button>
        <button onClick={redo} style={styles.toolButton} aria-label="Redo last action">
          {t('toolbar.redo')}
        </button>
        <button onClick={clear} style={styles.toolButton} aria-label="Clear canvas">
          {t('toolbar.clear')}
        </button>
        <button
          onClick={toggleTheme}
          style={styles.themeButton}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
        <select
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          value={i18n.language}
          style={styles.languageSelect}
          aria-label="Select language"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
          <option value="zh">中文</option>
          <option value="ja">日本語</option>
        </select>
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
    languageSelect: {
      padding: '6px 10px',
      backgroundColor: colors.surface,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '13px',
    } as React.CSSProperties,
  };
}
