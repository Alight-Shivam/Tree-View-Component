import { TreeNode } from '../components/TreeView/types';

/**
 * Find a node by ID in the tree
 */
export const findNodeById = (
  nodes: TreeNode[],
  nodeId: string
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === nodeId) {
      return node;
    }
    if (node.children) {
      const found = findNodeById(node.children, nodeId);
      if (found) return found;
    }
  }
  return null;
};

/**
 * Find parent node of a given node
 */
export const findParentNode = (
  nodes: TreeNode[],
  nodeId: string,
  parent: TreeNode | null = null
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === nodeId) {
      return parent;
    }
    if (node.children) {
      const found = findParentNode(node.children, nodeId, node);
      if (found !== null) return found;
    }
  }
  return null;
};

/**
 * Toggle node expansion state
 */
export const toggleNode = (nodes: TreeNode[], nodeId: string): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, isExpanded: !node.isExpanded };
    }
    if (node.children) {
      return { ...node, children: toggleNode(node.children, nodeId) };
    }
    return node;
  });
};

/**
 * Add a new child node to a parent
 */
export const addNode = (
  nodes: TreeNode[],
  parentId: string,
  newNode: TreeNode
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
        isExpanded: true,
        hasLazyChildren: false,
      };
    }
    if (node.children) {
      return { ...node, children: addNode(node.children, parentId, newNode) };
    }
    return node;
  });
};

/**
 * Remove a node and all its children
 */
export const removeNode = (nodes: TreeNode[], nodeId: string): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== nodeId)
    .map((node) => {
      if (node.children) {
        return { ...node, children: removeNode(node.children, nodeId) };
      }
      return node;
    });
};

/**
 * Edit node label
 */
export const editNode = (
  nodes: TreeNode[],
  nodeId: string,
  newLabel: string
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, label: newLabel };
    }
    if (node.children) {
      return { ...node, children: editNode(node.children, nodeId, newLabel) };
    }
    return node;
  });
};

/**
 * Load lazy children for a node
 */
export const loadChildren = (
  nodes: TreeNode[],
  nodeId: string,
  children: TreeNode[]
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return {
        ...node,
        children: children,
        isExpanded: true,
        isLoading: false,
        hasLazyChildren: false,
      };
    }
    if (node.children) {
      return { ...node, children: loadChildren(node.children, nodeId, children) };
    }
    return node;
  });
};

/**
 * Set loading state for a node
 */
export const setNodeLoading = (
  nodes: TreeNode[],
  nodeId: string,
  isLoading: boolean
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, isLoading };
    }
    if (node.children) {
      return { ...node, children: setNodeLoading(node.children, nodeId, isLoading) };
    }
    return node;
  });
};

/**
 * Move a node to a new parent and position
 */
export const moveNode = (
  nodes: TreeNode[],
  nodeId: string,
  newParentId: string | null,
  newIndex: number
): TreeNode[] => {
  // First, find and extract the node
  let nodeToMove: TreeNode | null = null;
  
  const removeFromTree = (nodes: TreeNode[]): TreeNode[] => {
    return nodes
      .filter((node) => {
        if (node.id === nodeId) {
          nodeToMove = node;
          return false;
        }
        return true;
      })
      .map((node) => {
        if (node.children) {
          return { ...node, children: removeFromTree(node.children) };
        }
        return node;
      });
  };

  let treeWithoutNode = removeFromTree(nodes);

  if (!nodeToMove) return nodes;

  // If moving to root level
  if (newParentId === null) {
    const result = [...treeWithoutNode];
    result.splice(newIndex, 0, nodeToMove);
    return result;
  }

  // If moving to a specific parent
  const addToParent = (nodes: TreeNode[]): TreeNode[] => {
    return nodes.map((node) => {
      if (node.id === newParentId) {
        const newChildren = [...(node.children || [])];
        newChildren.splice(newIndex, 0, nodeToMove!);
        return { ...node, children: newChildren, isExpanded: true };
      }
      if (node.children) {
        return { ...node, children: addToParent(node.children) };
      }
      return node;
    });
  };

  return addToParent(treeWithoutNode);
};

/**
 * Generate a unique ID for new nodes
 */
export const generateNodeId = (): string => {
  return `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get all descendant IDs of a node (for preventing circular drag)
 */
export const getDescendantIds = (node: TreeNode): string[] => {
  const ids: string[] = [node.id];
  if (node.children) {
    node.children.forEach((child) => {
      ids.push(...getDescendantIds(child));
    });
  }
  return ids;
};

/**
 * Flatten tree to list with depth information
 */
export const flattenTree = (
  nodes: TreeNode[],
  depth: number = 0
): Array<TreeNode & { depth: number }> => {
  const result: Array<TreeNode & { depth: number }> = [];
  
  nodes.forEach((node) => {
    result.push({ ...node, depth });
    if (node.isExpanded && node.children) {
      result.push(...flattenTree(node.children, depth + 1));
    }
  });
  
  return result;
};
