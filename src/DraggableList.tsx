import React, { useState } from "react";
import { List, Avatar, Typography } from "antd";
import { HolderOutlined } from "@ant-design/icons";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const { Text } = Typography;

interface ListItem {
  id: string;
  title: string;
  description: string;
  avatar: string;
}

const initialData: ListItem[] = [
  {
    id: "1",
    title: "React",
    description: "A JavaScript library for building user interfaces",
    avatar: "R",
  },
  {
    id: "2",
    title: "Angular",
    description: "A platform for building mobile and desktop web applications",
    avatar: "A",
  },
  {
    id: "3",
    title: "Vue",
    description: "The progressive JavaScript framework",
    avatar: "V",
  },
  {
    id: "4",
    title: "Svelte",
    description: "Cybernetically enhanced web apps",
    avatar: "S",
  },
  {
    id: "5",
    title: "Next.js",
    description: "The React framework for production",
    avatar: "N",
  },
  {
    id: "6",
    title: "Remix",
    description: "Full stack web framework for React",
    avatar: "Re",
  },
];

interface SortableItemProps {
  item: ListItem;
}

const SortableItem: React.FC<SortableItemProps> = ({ item }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: "default",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <List.Item
        style={{
          background: isDragging ? "#fafafa" : "white",
          borderRadius: 8,
          marginBottom: 4,
          padding: "12px 16px",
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
              cursor: "grab",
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

const DraggableList: React.FC = () => {
  const [items, setItems] = useState<ListItem[]>(initialData);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id);
        const newIndex = prev.findIndex((item) => item.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        <List
          bordered
          style={{ borderRadius: 8 }}
          dataSource={items}
          renderItem={(item) => <SortableItem key={item.id} item={item} />}
        />
      </SortableContext>
    </DndContext>
  );
};

export default DraggableList;
