import React from "react";
import { Typography } from "antd";
import DraggableList from "./components/DraggableList";

const { Title } = Typography;

function App() {
  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        padding: "0 16px",
      }}
    >
      <Title level={2} style={{ textAlign: "center", marginBottom: 24 }}>
        Drag & Reorder List
      </Title>
      <DraggableList />
    </div>
  );
}

export default App;
