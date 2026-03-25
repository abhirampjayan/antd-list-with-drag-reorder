import React from "react";
import { Button } from "antd";
import { SaveOutlined } from "@ant-design/icons";

interface SaveButtonProps {
  loading: boolean;
  onClick: () => void;
}

const SaveButton: React.FC<SaveButtonProps> = ({ loading, onClick }) => {
  return (
    <Button
      type="primary"
      icon={<SaveOutlined />}
      loading={loading}
      onClick={onClick}
      style={{ marginTop: 16 }}
      block
      size="large"
    >
      {loading ? "Saving..." : "Save Order"}
    </Button>
  );
};

export default SaveButton;
