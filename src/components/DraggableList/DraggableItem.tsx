import React from "react";
import { List, Avatar, Typography } from "antd";
import { HolderOutlined } from "@ant-design/icons";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { ListItem } from "../../types";

const { Text } = Typography;

interface DraggableItemProps {
  item: ListItem;
  isDragOverlay?: boolean;
}

const DraggableItem: React.FC<DraggableItemProps> = ({ item }) => {
  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    isDragging,
  } = useDraggable({ id: item.id });

  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: item.id });

  return (
    <div
      ref={(node) => {
        setDragRef(node);
        setDropRef(node);
      }}
      {...attributes}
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
          <HolderOutlined
            {...listeners}
            style={{
              cursor: isDragging ? "grabbing" : "grab",
              color: "#999",
              fontSize: 16,
            }}
          />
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
