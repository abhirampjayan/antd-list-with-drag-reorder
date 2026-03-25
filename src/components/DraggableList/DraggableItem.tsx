import React, { useRef } from "react";
import { List, Avatar, Typography } from "antd";
import { HolderOutlined } from "@ant-design/icons";
import { useDrag, useDrop } from "react-dnd";
import { ListItem, DRAG_TYPE } from "../../types";

const { Text } = Typography;

interface DragItem {
  id: string;
  index: number;
}

interface DraggableItemProps {
  item: ListItem;
  index: number;
  onMoveItem: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableItem: React.FC<DraggableItemProps> = ({
  item,
  index,
  onMoveItem,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, dragRef, previewRef] = useDrag({
    type: DRAG_TYPE,
    item: (): DragItem => ({ id: item.id, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, dropRef] = useDrop<DragItem, void, { isOver: boolean }>({
    accept: DRAG_TYPE,
    hover: (draggedItem, monitor) => {
      if (!ref.current) return;
      const dragIndex = draggedItem.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      // Only move when the cursor has crossed half of the item height
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      onMoveItem(dragIndex, hoverIndex);
      draggedItem.index = hoverIndex;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  // Combine drag preview and drop refs on the container
  previewRef(dropRef(ref));

  return (
    <div
      ref={ref}
      style={{
        opacity: isDragging ? 0.4 : 1,
        transition: "opacity 0.2s ease",
      }}
    >
      <List.Item
        style={{
          background: isOver ? "#e6f4ff" : "white",
          borderRadius: 8,
          marginBottom: 4,
          padding: "12px 16px",
          borderLeft: isOver ? "3px solid #1677ff" : "3px solid transparent",
          transition: "background 0.2s ease, border-left 0.2s ease",
        }}
        extra={
          <Text type="secondary" style={{ fontSize: 12 }}>
            #{item.id}
          </Text>
        }
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            width: "100%",
          }}
        >
          <span ref={dragRef} style={{ display: "flex" }}>
            <HolderOutlined
              style={{
                cursor: isDragging ? "grabbing" : "grab",
                color: "#999",
                fontSize: 16,
              }}
            />
          </span>
          <List.Item.Meta
            avatar={
              <Avatar style={{ backgroundColor: "#1677ff" }}>
                {item.avatar}
              </Avatar>
            }
            title={item.title}
            description={item.description}
          />
        </div>
      </List.Item>
    </div>
  );
};

export default DraggableItem;
