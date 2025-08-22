export interface DragItem {
  type: string;
  id: string;
  email: any;
}

export const ItemTypes = {
  EMAIL: 'email',
} as const;

export type Priority = 'high' | 'medium' | 'low' | 'archive' | 'unassigned';

export interface DropResult {
  priority: Priority;
}
