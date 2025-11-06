# ArrowPaint 🎨

A modern, accessible, and international web-based diagramming tool inspired by Excalidraw. ArrowPaint features a custom JSON format that separates content from presentation, enabling interactive, translatable, and styleable diagrams.

![ArrowPaint Demo](https://via.placeholder.com/800x400?text=ArrowPaint+Screenshot)

## ✨ Features

### Core Drawing Tools
- **Select Tool** - Click and drag to move elements
- **Rectangle** - Draw rectangles with customizable corner radius
- **Ellipse** - Create circles and ellipses
- **Diamond** - Make rhombus shapes
- **Arrow** - Connect elements with arrows
- **Text** - Add and edit text anywhere on the canvas

### Interactive Canvas
- **Zoom** - Mouse wheel zoom (10% to 500%)
- **Pan** - Middle mouse button or hold Space to pan
- **Drag to Draw** - Click and drag to create shapes of any size
- **Selection** - Click to select, visual feedback with animated borders
- **Resize Handles** - 8 resize handles for precise resizing

### Visual Design
- **Dark/Light Theme** - Toggle between themes (defaults to dark)
- **Animated Selection** - Smooth animations and glowing effects
- **High Contrast** - Accessible color schemes
- **Google Noto Sans** - Supports 140+ writing systems

### Internationalization (i18n)
ArrowPaint supports multiple languages with full UI translation:
- 🇺🇸 English (default)
- 🇪🇸 Spanish (Español)
- 🇫🇷 French (Français)
- 🇩🇪 German (Deutsch)
- 🇨🇳 Chinese (中文)
- 🇯🇵 Japanese (日本語)

**About Internationalization:**
- Text elements support any Unicode text
- Automatic browser language detection
- Manual language selection from toolbar
- Language preference saved in localStorage
- Browser translation tools also supported

### Accessibility (a11y)
- ARIA labels throughout the interface
- Keyboard navigation support
- Focus indicators
- Screen reader compatible
- High contrast mode support

### State Management
- **Undo/Redo** - Full history with keyboard shortcuts
- **Clear Canvas** - Reset with one click
- **Save/Load** - JSON format for easy storage and sharing

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ArrowPaint
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:4173`

### Building for Production

```bash
npm run build
npm run preview
```

## 🧪 Testing

ArrowPaint includes comprehensive automated testing with Playwright.

### Running Tests

```bash
# Run tests in headless mode
npm run test:e2e

# Run tests with UI
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed
```

### Test Coverage

- **Basic Functionality** - Drawing tools, selection, zoom, pan
- **Internationalization** - Language switching, UI translation
- **Accessibility** - ARIA labels, keyboard navigation, focus

### Testing Features

Playwright tests simulate:
- Mouse clicks and drags
- Mouse wheel scrolling
- Keyboard input
- Theme switching
- Language switching
- Element creation and manipulation

## 🎯 Usage

### Creating Diagrams

1. **Select a Tool** - Click a tool button in the toolbar
2. **Draw** - Click and drag on the canvas to create shapes
3. **Select** - Click the Select tool, then click elements to select them
4. **Modify** - Use the Properties Panel to change colors, sizes, etc.
5. **Edit Text** - Double-click text elements to edit

### Keyboard Shortcuts

- `Space + Drag` - Pan the canvas
- `Mouse Wheel` - Zoom in/out
- `Middle Mouse + Drag` - Pan the canvas

### Properties Panel

When an element is selected, the Properties Panel shows:
- **Position** - X, Y coordinates
- **Size** - Width, Height
- **Style** - Stroke color, fill color, stroke width, style (solid/dashed/dotted)
- **Corner Radius** - For rectangles
- **Opacity** - Transparency level
- **Font Size** - For text elements

### Theme Toggle

Click the 🌙/☀️ button in the toolbar to switch between dark and light modes.

### Language Selection

Use the language dropdown in the toolbar to switch languages. Your preference is automatically saved.

## 🏗️ Architecture

### Tech Stack
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **SVG** - Rendering
- **react-i18next** - Internationalization
- **Playwright** - End-to-end testing

### Project Structure

```
src/
├── components/          # React components
│   ├── Canvas.tsx      # Main drawing canvas
│   ├── Toolbar.tsx     # Tool selection toolbar
│   ├── PropertiesPanel.tsx  # Element properties
│   ├── Rectangle.tsx   # Rectangle component
│   ├── Ellipse.tsx     # Ellipse component
│   ├── Diamond.tsx     # Diamond component
│   ├── Arrow.tsx       # Arrow component
│   └── Text.tsx        # Text component
├── state/              # State management
│   ├── sceneStore.ts   # Scene and element state
│   └── themeStore.ts   # Theme management
├── types/              # TypeScript types
│   └── types.ts        # Element and scene types
├── i18n/               # Internationalization
│   ├── i18n.ts         # i18n configuration
│   └── locales/        # Translation files
└── hooks/              # Custom React hooks
```

### State Management

ArrowPaint uses Zustand for lightweight state management:
- `sceneStore` - Elements, selection, history
- `themeStore` - Theme colors, toggling

### Element Format

```typescript
interface ArrowPaintElement {
  id: string;
  type: 'rectangle' | 'ellipse' | 'diamond' | 'arrow' | 'text';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  style: {
    strokeColor: string;
    backgroundColor: string;
    strokeWidth: number;
    strokeStyle: 'solid' | 'dashed' | 'dotted';
    cornerRadius: number;
    opacity: number;
  };
  // Optional fields for text and arrows
  textKey?: string;
  defaultText?: string;
  points?: { x: number; y: number }[];
}
```

## 🌍 Internationalization

### Adding New Languages

1. Open `src/i18n/i18n.ts`
2. Add a new language code to the `resources` object:
```typescript
const resources = {
  // ... existing languages
  pt: {
    translation: {
      toolbar: { /* ... */ },
      properties: { /* ... */ },
      // ... other sections
    }
  }
}
```

### Translation Keys

All text uses translation keys:
- `toolbar.*` - Toolbar buttons and labels
- `properties.*` - Properties panel text
- `canvas.*` - Canvas overlay text
- `themes.*` - Theme names

### Browser Translation

Most modern browsers include built-in translation features:
- **Chrome/Edge**: Right-click → "Translate"
- **Firefox**: Right-click → "Translate to [Language]"
- **Safari**: Uses macOS translation

For maximum compatibility, use Unicode fonts like Noto Sans which supports 140+ writing systems.

## ♿ Accessibility

ArrowPaint is designed to be accessible to all users:

### Screen Readers
- All buttons have ARIA labels
- Canvas has descriptive aria-label
- Toolbar uses role="toolbar"
- Form controls are properly labeled

### Keyboard Navigation
- Tab navigation throughout
- Focus indicators on all interactive elements
- Enter/Space activation

### Visual Accessibility
- High contrast color schemes
- Focus indicators
- Clear visual hierarchy
- Supports system dark/light mode

## 🧪 MCP Testing Capabilities

Regarding automated testing, the browser automation capabilities include:

### Playwright Features
- **Mouse Simulation** - Clicks, drags, wheel scrolling
- **Keyboard Input** - Text entry, key combinations
- **Multi-browser** - Chrome, Firefox, Safari
- **Screenshots** - Automatic on failures
- **Network Control** - Request interception
- **JavaScript Execution** - Custom test logic

The development environment can simulate:
- Drawing operations (mouse down, move, up)
- Zoom interactions (mouse wheel)
- Pan gestures (middle click + drag)
- Text editing (double-click, type, blur)
- UI interactions (buttons, dropdowns, toggles)

## 🚧 Future Enhancements

Planned features:
- [ ] Draggable/dockable panels
- [ ] More shape types
- [ ] Image import/export
- [ ] Collaboration features
- [ ] Cloud storage
- [ ] Advanced animations
- [ ] Grouping/ungrouping
- [ ] Alignment tools
- [ ] Layers/Z-index control
- [ ] Snap to grid
- [ ] Export to PNG/SVG/PDF

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Inspired by [Excalidraw](https://excalidraw.com)
- Icons and design patterns from various open-source projects
- Internationalization powered by [react-i18next](https://react.i18next.com)

---

**Built with ❤️ by [Your Name]**

For questions, issues, or contributions, please visit our [GitHub repository](https://github.com/yourusername/arrowpaint).
