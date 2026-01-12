import React, { useState, useRef, useEffect, memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Trash2,
  GripVertical,
  Loader2,
} from 'lucide-react';
import { TreeNode as TreeNodeType } from './types';
import styles from './TreeView.module.css';
import clsx from 'clsx';

interface TreeNodeProps {
  node: TreeNodeType;
  depth: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string) => void;
  onRemove: (nodeId: string) => void;
  onEdit: (nodeId: string, newLabel: string) => void;
  onLazyLoad: (nodeId: string) => Promise<void>;
  isDragging?: boolean;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = ({
  node,
  depth,
  onToggle,
  onAdd,
  onRemove,
  onEdit,
  onLazyLoad,
  isDragging: isDraggingProp,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.label);
  const [isAddingChild, setIsAddingChild] = useState(false);
  const [newChildLabel, setNewChildLabel] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: node.id,
    data: {
      type: 'tree-node',
      node,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Focus input when editing starts
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Focus add input when adding starts
  useEffect(() => {
    if (isAddingChild && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [isAddingChild]);

  const hasChildren = node.children && node.children.length > 0;
  const canExpand = hasChildren || node.hasLazyChildren;

  const handleToggle = async () => {
    if (node.hasLazyChildren && !node.children) {
      await onLazyLoad(node.id);
    } else {
      onToggle(node.id);
    }
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleEditSubmit = () => {
    if (editValue.trim() && editValue !== node.label) {
      onEdit(node.id, editValue.trim());
    } else {
      setEditValue(node.label);
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setEditValue(node.label);
      setIsEditing(false);
    }
  };

  const handleAddChild = () => {
    setIsAddingChild(true);
  };

  const handleAddSubmit = () => {
    if (newChildLabel.trim()) {
      onAdd(node.id);
      setNewChildLabel('');
    }
    setIsAddingChild(false);
  };

  const handleAddKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddSubmit();
    } else if (e.key === 'Escape') {
      setNewChildLabel('');
      setIsAddingChild(false);
    }
  };

  const getNodeColor = () => {
    if (depth === 0) return '#3b82f6'; // Blue for root
    return '#84cc16'; // Green for children
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={clsx(styles.nodeContainer, {
          [styles.dragging]: isDragging || isDraggingProp,
        })}
      >
        <div
          className={styles.node}
          style={{ paddingLeft: `${depth * 24}px` }}
        >
          {/* Drag Handle */}
          <div
            className={styles.dragHandle}
            {...attributes}
            {...listeners}
          >
            <GripVertical size={16} />
          </div>

          {/* Expand/Collapse Button */}
          <button
            className={clsx(styles.expandButton, {
              [styles.hidden]: !canExpand,
            })}
            onClick={handleToggle}
            disabled={node.isLoading}
          >
            {node.isLoading ? (
              <Loader2 size={16} className={styles.spinner} />
            ) : node.isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>

          {/* Node Icon */}
          <div
            className={styles.nodeIcon}
            style={{ backgroundColor: getNodeColor() }}
          >
            {node.label.charAt(0).toUpperCase()}
          </div>

          {/* Node Content */}
          <div className={styles.nodeContent}>
            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                className={styles.editInput}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={handleEditSubmit}
                onKeyDown={handleEditKeyDown}
              />
            ) : (
              <span
                className={styles.nodeLabel}
                onDoubleClick={handleDoubleClick}
              >
                {node.label}
              </span>
            )}
            <span className={styles.nodeLevel}>{node.level}</span>
          </div>

          {/* Actions */}
          <div className={styles.nodeActions}>
            <button
              className={styles.actionButton}
              onClick={handleAddChild}
              title="Add child node"
            >
              <Plus size={16} />
            </button>
            <button
              className={clsx(styles.actionButton, styles.deleteButton)}
              onClick={() => onRemove(node.id)}
              title="Remove node"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Child Input */}
      {isAddingChild && (
        <div
          className={styles.addChildContainer}
          style={{ paddingLeft: `${(depth + 1) * 24 + 40}px` }}
        >
          <input
            ref={addInputRef}
            type="text"
            className={styles.addInput}
            placeholder="Enter node name..."
            value={newChildLabel}
            onChange={(e) => setNewChildLabel(e.target.value)}
            onBlur={handleAddSubmit}
            onKeyDown={handleAddKeyDown}
          />
        </div>
      )}

      {/* Render Children */}
      {node.isExpanded && node.children && (
        <div className={styles.children}>
          {node.children.map((child) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              depth={depth + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onRemove={onRemove}
              onEdit={onEdit}
              onLazyLoad={onLazyLoad}
            />
          ))}
        </div>
      )}
    </>
  );
};

export const TreeNode = memo(TreeNodeComponent);
