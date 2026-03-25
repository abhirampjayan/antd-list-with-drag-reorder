export interface ListItem {
  id: string;
  title: string;
  description: string;
  avatar: string;
}

export interface SaveOrderResponse {
  success: boolean;
  message: string;
  timestamp: string;
  order: { id: string; position: number }[];
}

export const DRAG_TYPE = "LIST_ITEM";
