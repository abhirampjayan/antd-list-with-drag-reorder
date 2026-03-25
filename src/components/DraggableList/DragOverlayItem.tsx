import React from "react";
import { List, Avatar, Typography } from "antd";
import { HolderOutlined } from "@ant-design/icons";
import { ListItem } from "../../types";

const { Text } = Typography;

interface DragOverlayItemProps {
  item: ListItem;
}

const DragOverlayItem: React.FC<DragOverlayItemProps> = ({ item }) => {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        border: "1px solid #d9d9d9",
      }}
    >
      <List.Item
        style={{ padding: "12px 16px" }}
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
            style={{ cursor: "grabbing", color: "#999", fontSize: 16 }}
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

export default DragOverlayItem;
