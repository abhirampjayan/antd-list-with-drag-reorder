import React from "react";
import { Typography, Tag } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import { SaveOrderResponse } from "../../types";

const { Text, Paragraph } = Typography;

interface SaveResponseProps {
  response: SaveOrderResponse;
}

const SaveResponse: React.FC<SaveResponseProps> = ({ response }) => {
  return (
    <div
      style={{
        marginTop: 16,
        padding: 16,
        background: "#f6ffed",
        border: "1px solid #b7eb8f",
        borderRadius: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 16 }} />
        <Text strong>{response.message}</Text>
      </div>

      <Paragraph
        type="secondary"
        style={{ marginTop: 8, marginBottom: 8, fontSize: 12 }}
      >
        Saved at: {new Date(response.timestamp).toLocaleString()}
      </Paragraph>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {response.order.map((entry) => (
          <Tag key={entry.id} color="blue">
            ID: {entry.id} → Position: {entry.position}
          </Tag>
        ))}
      </div>

      <Paragraph
        style={{ marginTop: 12, marginBottom: 0, fontSize: 12 }}
        type="secondary"
      >
        Payload sent to backend:
      </Paragraph>
      <pre
        style={{
          background: "#fafafa",
          padding: 8,
          borderRadius: 4,
          fontSize: 12,
          marginTop: 4,
          overflow: "auto",
        }}
      >
        {JSON.stringify(response.order, null, 2)}
      </pre>
    </div>
  );
};

export default SaveResponse;
