import { ListItem, SaveOrderResponse } from "../types";

export const saveOrder = (items: ListItem[]): Promise<SaveOrderResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Order saved successfully",
        timestamp: new Date().toISOString(),
        order: items.map((item, index) => ({
          id: item.id,
          position: index + 1,
        })),
      });
    }, 800);
  });
};
