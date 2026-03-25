import React, { useState, useCallback, useEffect } from "react";
import { List } from "antd";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import DraggableItem from "./DraggableItem";
import { ListItem } from "../../types";
import { initialItems } from "../../data/items";

interface DraggableListProps {
  onOrderChange: (items: ListItem[]) => void;
}

const DraggableList: React.FC<DraggableListProps> = ({ onOrderChange }) => {
  const [items, setItems] = useState<ListItem[]>(initialItems);

  useEffect(() => {
    onOrderChange(items);
  }, [items, onOrderChange]);

  const moveItem = useCallback((dragIndex: number, hoverIndex: number) => {
    setItems((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(dragIndex, 1);
      updated.splice(hoverIndex, 0, removed);
      return updated;
    });
  }, []);

  return (
    <DndProvider backend={HTML5Backend}>
      <List
        bordered
        style={{ borderRadius: 8 }}
        dataSource={items}
        renderItem={(item, index) => (
          <DraggableItem
            key={item.id}
            item={item}
            index={index}
            onMoveItem={moveItem}
          />
        )}
      />
    </DndProvider>
  );
};

export default DraggableList;
