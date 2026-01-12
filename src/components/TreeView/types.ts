// Type definitions for the Tree View component

export interface TreeNode {
  id: string;
  label: string;
  level: string; // e.g., "Level A", "Level B"
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasLazyChildren?: boolean; // Indicates if children need to be loaded
  parentId?: string | null;
}

export interface TreeViewProps {
  data: TreeNode[];
  onDataChange?: (newData: TreeNode[]) => void;
  onNodeAdd?: (parentId: string, newNode: TreeNode) => void;
  onNodeRemove?: (nodeId: string) => void;
  onNodeEdit?: (nodeId: string, newLabel: string) => void;
  onLazyLoad?: (nodeId: string) => Promise<TreeNode[]>;
}

export interface TreeNodeProps {
  node: TreeNode;
  depth: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string) => void;
  onRemove: (nodeId: string) => void;
  onEdit: (nodeId: string, newLabel: string) => void;
  onLazyLoad: (nodeId: string) => Promise<void>;
  onDragStart?: (nodeId: string) => void;
  onDragEnd?: () => void;
}

export interface DragItem {
  id: string;
  type: 'tree-node';
}

export type TreeAction =
  | { type: 'TOGGLE_NODE'; nodeId: string }
  | { type: 'ADD_NODE'; parentId: string; newNode: TreeNode }
  | { type: 'REMOVE_NODE'; nodeId: string }
  | { type: 'EDIT_NODE'; nodeId: string; newLabel: string }
  | { type: 'LOAD_CHILDREN'; nodeId: string; children: TreeNode[] }
  | { type: 'SET_LOADING'; nodeId: string; isLoading: boolean }
  | { type: 'MOVE_NODE'; nodeId: string; newParentId: string | null; newIndex: number }
  | { type: 'SET_TREE'; tree: TreeNode[] };
