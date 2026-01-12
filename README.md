# 🌳 Tree View Component

A fully-featured, production-ready Tree View component built with React 18, TypeScript, and modern 2026 web standards.

![Tree View Demo](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- ✅ **Expand/Collapse Nodes** - Toggle visibility with smooth animations
- ✅ **Add New Nodes** - Create child nodes with inline input
- ✅ **Remove Nodes** - Delete nodes with confirmation dialog
- ✅ **Drag & Drop** - Reorder and reorganize the tree structure
- ✅ **Lazy Loading** - Load child nodes on-demand with simulated API calls
- ✅ **Inline Editing** - Double-click to edit node labels
- ✅ **TypeScript** - Full type safety throughout the codebase
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Accessible** - Keyboard navigation and screen reader support
- ✅ **Dark Mode** - Automatic dark mode detection

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+ or pnpm 8+

### Installation

```bash
# Clone or navigate to the project
cd tree-view-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`

## 📦 Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
tree-view-app/
├── src/
│   ├── components/
│   │   ├── TreeView/
│   │   │   ├── TreeView.tsx           # Main tree component
│   │   │   ├── TreeNode.tsx           # Individual node component
│   │   │   ├── TreeView.module.css    # Component styles
│   │   │   ├── types.ts               # TypeScript definitions
│   │   │   ├── useTreeState.ts        # State management hook
│   │   │   └── index.ts               # Exports
│   │   └── ConfirmDialog/
│   │       ├── ConfirmDialog.tsx      # Confirmation dialog
│   │       └── ConfirmDialog.module.css
│   ├── utils/
│   │   ├── treeHelpers.ts             # Tree manipulation functions
│   │   └── mockApi.ts                 # Simulated API calls
│   ├── App.tsx                        # Main application
│   ├── App.css                        # App styles
│   ├── main.tsx                       # Entry point
│   └── index.css                      # Global styles
├── public/                            # Static assets
├── package.json                       # Dependencies
├── tsconfig.json                      # TypeScript config
├── vite.config.ts                     # Vite config
└── README.md                          # Documentation
```

## 🎯 Component API

### TreeView Component

```tsx
import { TreeView } from './components/TreeView';

<TreeView
  data={treeData}
  onDataChange={(newData) => console.log(newData)}
/>
```

**Props:**

| Prop | Type | Description |
|------|------|-------------|
| `data` | `TreeNode[]` | Initial tree data |
| `onDataChange` | `(data: TreeNode[]) => void` | Callback when tree changes |

### TreeNode Type

```typescript
interface TreeNode {
  id: string;
  label: string;
  level: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasLazyChildren?: boolean;
  parentId?: string | null;
}
```

## 🎨 Features in Detail

### 1. Expand/Collapse

Click the chevron icon (▶/▼) to toggle node visibility. Nodes with `hasLazyChildren` will load children from the API when first expanded.

### 2. Add Nodes

Click the **+** button to add a child node. Type the name and press Enter to create, or Escape to cancel.

### 3. Edit Nodes

Double-click any node label to edit inline. Press Enter to save or Escape to cancel.

### 4. Delete Nodes

Click the trash icon (🗑️) to delete a node. A confirmation dialog will appear before deletion. Deleting a node removes all its children.

### 5. Drag & Drop

Click and drag the handle (⋮⋮) to reorder nodes. The drag preview shows which node is being moved.

### 6. Lazy Loading

Nodes with the `hasLazyChildren` flag will load their children when expanded. A loading spinner appears during the fetch.

## 🛠️ Technology Stack

- **React 18.3** - Latest React with concurrent features
- **TypeScript 5.6** - Type-safe development
- **Vite 6.0** - Lightning-fast build tool
- **@dnd-kit 6.3** - Modern, accessible drag-and-drop
- **CSS Modules** - Scoped component styling
- **Lucide React** - Beautiful, consistent icons

## 🎨 Customization

### Styling

The component uses CSS Modules for styling. You can customize colors, spacing, and animations by editing:

- `TreeView.module.css` - Tree and node styles
- `App.css` - Application layout
- `ConfirmDialog.module.css` - Dialog styles

### Colors

Node colors are set in `TreeNode.tsx`:

```typescript
const getNodeColor = () => {
  if (depth === 0) return '#3b82f6'; // Blue for root
  return '#84cc16'; // Green for children
};
```

### API Integration

Replace the mock API in `mockApi.ts` with real API calls:

```typescript
export const fetchChildNodes = async (parentId: string) => {
  const response = await fetch(`/api/nodes/${parentId}/children`);
  return response.json();
};
```

## 🧪 Testing

The component is built with testing in mind:

- Pure functions in `treeHelpers.ts` are easily testable
- Component logic is separated from presentation
- Mock data generators for testing edge cases

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Performance Optimizations

- **React.memo** - Prevents unnecessary re-renders
- **useCallback** - Memoizes event handlers
- **CSS Modules** - Tree-shakeable styles
- **Lazy Loading** - Only loads data when needed
- **Virtual Scrolling Ready** - Structure supports virtualization

## 📝 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

For questions or issues, please open an issue on GitHub.

---

**Built with ❤️ using 2026 web standards**
