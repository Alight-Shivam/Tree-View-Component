import { TreeNode } from '../components/TreeView/types';
import { generateNodeId } from './treeHelpers';

/**
 * Simulates an API call to fetch child nodes
 * Returns a promise that resolves after a delay
 */
export const fetchChildNodes = async (
  parentId: string,
  parentLevel: string
): Promise<TreeNode[]> => {
  // Simulate network delay (500ms - 1500ms)
  const delay = Math.random() * 1000 + 500;
  
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Generate 2-4 random child nodes
  const childCount = Math.floor(Math.random() * 3) + 2;
  const children: TreeNode[] = [];

  for (let i = 0; i < childCount; i++) {
    const hasGrandchildren = Math.random() > 0.6; // 40% chance of having lazy children
    
    children.push({
      id: generateNodeId(),
      label: `Child ${i + 1} of ${parentId.slice(-4)}`,
      level: getNextLevel(parentLevel),
      parentId: parentId,
      isExpanded: false,
      hasLazyChildren: hasGrandchildren,
      children: hasGrandchildren ? undefined : [],
    });
  }

  return children;
};

/**
 * Get the next level label
 */
const getNextLevel = (currentLevel: string): string => {
  const match = currentLevel.match(/Level ([A-Z])/);
  if (match) {
    const currentLetter = match[1];
    const nextLetter = String.fromCharCode(currentLetter.charCodeAt(0) + 1);
    return `Level ${nextLetter}`;
  }
  return 'Level A';
};

/**
 * Generate initial mock data
 */
export const generateInitialData = (): TreeNode[] => {
  return [
    {
      id: 'node-1',
      label: 'Root Node A',
      level: 'Level A',
      isExpanded: true,
      children: [
        {
          id: 'node-1-1',
          label: 'Child 1',
          level: 'Level A',
          parentId: 'node-1',
          isExpanded: false,
          children: [
            {
              id: 'node-1-1-1',
              label: 'Grandchild 1',
              level: 'Level A',
              parentId: 'node-1-1',
              hasLazyChildren: true,
            },
            {
              id: 'node-1-1-2',
              label: 'Grandchild 2',
              level: 'Level A',
              parentId: 'node-1-1',
              children: [],
            },
          ],
        },
        {
          id: 'node-1-2',
          label: 'Child 2',
          level: 'Level A',
          parentId: 'node-1',
          hasLazyChildren: true,
        },
        {
          id: 'node-1-3',
          label: 'Child 3',
          level: 'Level A',
          parentId: 'node-1',
          children: [],
        },
      ],
    },
    {
      id: 'node-2',
      label: 'Root Node B',
      level: 'Level A',
      isExpanded: false,
      hasLazyChildren: true,
    },
  ];
};

/**
 * Simulates saving tree data to backend
 */
export const saveTreeData = async (data: TreeNode[]): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  console.log('Tree data saved:', data);
  return true;
};
