import { useGridStore } from '../state/gridStore';
import { useThemeStore } from '../state/themeStore';

export const SettingsPanel = () => {
  const { colors } = useThemeStore();
  const { enabled, size, snapToGrid, setEnabled, setSize, setSnapToGrid } = useGridStore();

  const styles = getStyles(colors);

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>Settings</h3>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Grid</h4>

        <div style={styles.row}>
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              style={styles.checkbox}
            />
            Show Grid
          </label>
        </div>

        {enabled && (
          <>
            <div style={styles.row}>
              <label style={styles.label}>Grid Size:</label>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
                style={styles.slider}
              />
              <span style={styles.value}>{size}px</span>
            </div>

            <div style={styles.row}>
              <label style={styles.label}>
                <input
                  type="checkbox"
                  checked={snapToGrid}
                  onChange={(e) => setSnapToGrid(e.target.checked)}
                  style={styles.checkbox}
                />
                Snap to Grid
              </label>
            </div>
          </>
        )}
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Canvas</h4>
        <div style={styles.info}>
          <p style={styles.infoText}>
            <strong>Controls:</strong>
          </p>
          <ul style={styles.list}>
            <li>Mouse Wheel: Zoom (10% - 500%)</li>
            <li>Space + Drag: Pan canvas</li>
            <li>Middle Mouse + Drag: Pan canvas</li>
            <li>Double-click Text: Edit text</li>
          </ul>
        </div>
      </div>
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
      flexWrap: 'wrap' as const,
    },
    label: {
      fontSize: '13px',
      color: colors.text,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    checkbox: {
      cursor: 'pointer',
    },
    slider: {
      flex: 1,
      minWidth: '80px',
    },
    value: {
      minWidth: '40px',
      fontSize: '13px',
      textAlign: 'right' as const,
      color: colors.text,
    },
    info: {
      backgroundColor: colors.surfaceSecondary,
      padding: '10px',
      borderRadius: '4px',
    },
    infoText: {
      margin: '0 0 8px 0',
      fontSize: '13px',
      fontWeight: 'bold',
      color: colors.text,
    },
    list: {
      margin: '0',
      paddingLeft: '20px',
      fontSize: '12px',
      color: colors.textSecondary,
    },
  };
}
