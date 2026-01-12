import React, { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { TreeNode } from './TreeNode';
import { TreeNode as TreeNodeType } from './types';
import { useTreeState } from './useTreeState';
import { ConfirmDialog } from '../ConfirmDialog/ConfirmDialog';
import { findNodeById, generateNodeId } from '../../utils/treeHelpers';
import { fetchChildNodes } from '../../utils/mockApi';
import styles from './TreeView.module.css';

interface TreeViewProps {
  data: TreeNodeType[];
  onDataChange?: (newData: TreeNodeType[]) => void;
}

export const TreeView: React.FC<TreeViewProps> = ({ data, onDataChange }) => {
  const {
    tree,
    handleToggle,
    handleAdd,
    handleRemove,
    handleEdit,
    handleLoadChildren,
    handleSetLoading,
    handleMove,
  } = useTreeState(data);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{
    isOpen: boolean;
    nodeId: string | null;
    nodeLabel: string;
  }>({
    isOpen: false,
    nodeId: null,
    nodeLabel: '',
  });

  // Configure drag sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required to start drag
      },
    })
  );

  // Notify parent of data changes
  React.useEffect(() => {
    if (onDataChange) {
      onDataChange(tree);
    }
  }, [tree, onDataChange]);

  // Handle lazy loading
  const handleLazyLoad = useCallback(
    async (nodeId: string) => {
      const node = findNodeById(tree, nodeId);
      if (!node) return;

      handleSetLoading(nodeId, true);

      try {
        const children = await fetchChildNodes(nodeId, node.level);
        handleLoadChildren(nodeId, children);
      } catch (error) {
        console.error('Failed to load children:', error);
        handleSetLoading(nodeId, false);
      }
    },
    [tree, handleSetLoading, handleLoadChildren]
  );

  // Handle add node
  const handleAddNode = useCallback(
    (parentId: string) => {
      const newNode: TreeNodeType = {
        id: generateNodeId(),
        label: `New Node`,
        level: 'Level A',
        parentId: parentId,
        isExpanded: false,
        children: [],
      };
      handleAdd(parentId, newNode);
    },
    [handleAdd]
  );

  // Handle remove node with confirmation
  const handleRemoveNode = useCallback(
    (nodeId: string) => {
      const node = findNodeById(tree, nodeId);
      if (!node) return;

      setConfirmDelete({
        isOpen: true,
        nodeId: nodeId,
        nodeLabel: node.label,
      });
    },
    [tree]
  );

  const confirmRemoveNode = useCallback(() => {
    if (confirmDelete.nodeId) {
      handleRemove(confirmDelete.nodeId);
    }
    setConfirmDelete({ isOpen: false, nodeId: null, nodeLabel: '' });
  }, [confirmDelete.nodeId, handleRemove]);

  const cancelRemoveNode = useCallback(() => {
    setConfirmDelete({ isOpen: false, nodeId: null, nodeLabel: '' });
  }, []);

  // Get all node IDs for sortable context
  const getAllNodeIds = (nodes: TreeNodeType[]): string[] => {
    const ids: string[] = [];
    const traverse = (nodes: TreeNodeType[]) => {
      nodes.forEach((node) => {
        ids.push(node.id);
        if (node.children) {
          traverse(node.children);
        }
      });
    };
    traverse(nodes);
    return ids;
  };

  const nodeIds = getAllNodeIds(tree);

  // Handle drag start
  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      setActiveId(null);
      return;
    }

    // For now, we'll just reorder at the same level
    // You can extend this to support cross-level dragging
    const activeNode = findNodeById(tree, active.id as string);
    const overNode = findNodeById(tree, over.id as string);

    if (activeNode && overNode) {
      // Simple implementation: move to same parent as over node
      // In a production app, you'd want more sophisticated drop zone detection
      handleMove(active.id as string, overNode.parentId || null, 0);
    }

    setActiveId(null);
  };

  const activeNode = activeId ? findNodeById(tree, activeId) : null;

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.treeView}>
          <SortableContext items={nodeIds} strategy={verticalListSortingStrategy}>
            {tree.map((node) => (
              <TreeNode
                key={node.id}
                node={node}
                depth={0}
                onToggle={handleToggle}
                onAdd={handleAddNode}
                onRemove={handleRemoveNode}
                onEdit={handleEdit}
                onLazyLoad={handleLazyLoad}
              />
            ))}
          </SortableContext>
        </div>

        <DragOverlay>
          {activeNode ? (
            <div className={styles.dragOverlay}>
              <div className={styles.nodeIcon} style={{ backgroundColor: '#3b82f6' }}>
                {activeNode.label.charAt(0).toUpperCase()}
              </div>
              <span className={styles.nodeLabel}>{activeNode.label}</span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        title="Delete Node"
        message={`Are you sure you want to delete "${confirmDelete.nodeLabel}" and all its children? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={confirmRemoveNode}
        onCancel={cancelRemoveNode}
      />
    </>
  );
};
