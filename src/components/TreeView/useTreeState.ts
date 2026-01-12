import { useReducer, useCallback } from 'react';
import { TreeNode, TreeAction } from './types';
import {
  toggleNode,
  addNode,
  removeNode,
  editNode,
  loadChildren,
  setNodeLoading,
  moveNode,
} from '../../utils/treeHelpers';

/**
 * Reducer function for tree state management
 */
const treeReducer = (state: TreeNode[], action: TreeAction): TreeNode[] => {
  switch (action.type) {
    case 'TOGGLE_NODE':
      return toggleNode(state, action.nodeId);

    case 'ADD_NODE':
      return addNode(state, action.parentId, action.newNode);

    case 'REMOVE_NODE':
      return removeNode(state, action.nodeId);

    case 'EDIT_NODE':
      return editNode(state, action.nodeId, action.newLabel);

    case 'LOAD_CHILDREN':
      return loadChildren(state, action.nodeId, action.children);

    case 'SET_LOADING':
      return setNodeLoading(state, action.nodeId, action.isLoading);

    case 'MOVE_NODE':
      return moveNode(state, action.nodeId, action.newParentId, action.newIndex);

    case 'SET_TREE':
      return action.tree;

    default:
      return state;
  }
};

/**
 * Custom hook for managing tree state
 */
export const useTreeState = (initialData: TreeNode[]) => {
  const [tree, dispatch] = useReducer(treeReducer, initialData);

  const handleToggle = useCallback((nodeId: string) => {
    dispatch({ type: 'TOGGLE_NODE', nodeId });
  }, []);

  const handleAdd = useCallback((parentId: string, newNode: TreeNode) => {
    dispatch({ type: 'ADD_NODE', parentId, newNode });
  }, []);

  const handleRemove = useCallback((nodeId: string) => {
    dispatch({ type: 'REMOVE_NODE', nodeId });
  }, []);

  const handleEdit = useCallback((nodeId: string, newLabel: string) => {
    dispatch({ type: 'EDIT_NODE', nodeId, newLabel });
  }, []);

  const handleLoadChildren = useCallback((nodeId: string, children: TreeNode[]) => {
    dispatch({ type: 'LOAD_CHILDREN', nodeId, children });
  }, []);

  const handleSetLoading = useCallback((nodeId: string, isLoading: boolean) => {
    dispatch({ type: 'SET_LOADING', nodeId, isLoading });
  }, []);

  const handleMove = useCallback(
    (nodeId: string, newParentId: string | null, newIndex: number) => {
      dispatch({ type: 'MOVE_NODE', nodeId, newParentId, newIndex });
    },
    []
  );

  const setTree = useCallback((newTree: TreeNode[]) => {
    dispatch({ type: 'SET_TREE', tree: newTree });
  }, []);

  return {
    tree,
    handleToggle,
    handleAdd,
    handleRemove,
    handleEdit,
    handleLoadChildren,
    handleSetLoading,
    handleMove,
    setTree,
  };
};
