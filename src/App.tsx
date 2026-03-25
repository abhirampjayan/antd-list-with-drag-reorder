import React, { useState, useCallback, useRef } from "react";
import { Typography, message } from "antd";
import DraggableList from "./components/DraggableList";
import { SaveButton, SaveResponse } from "./components/SaveOrder";
import { saveOrder } from "./services/api";
import { ListItem, SaveOrderResponse } from "./types";

const { Title } = Typography;

function App() {
  const [saving, setSaving] = useState(false);
  const [lastResponse, setLastResponse] = useState<SaveOrderResponse | null>(
    null
  );
  const itemsRef = useRef<ListItem[]>([]);

  const handleOrderChange = useCallback((items: ListItem[]) => {
    itemsRef.current = items;
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await saveOrder(itemsRef.current);
      setLastResponse(response);
      message.success("Order saved successfully!");
    } catch {
      message.error("Failed to save order");
    } finally {
      setSaving(false);
    }
  };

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
      <DraggableList onOrderChange={handleOrderChange} />
      <SaveButton loading={saving} onClick={handleSave} />
      {lastResponse && <SaveResponse response={lastResponse} />}
    </div>
  );
}

export default App;
