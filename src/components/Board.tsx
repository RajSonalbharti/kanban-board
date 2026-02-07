import { useState } from "react";
import Column from "./Column";

type Card = {
  id: string;
  title: string;
};

export type ColumnType = {
  id: string;
  title: string;
  color: string;
  cards: Card[];
};

export default function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>([
    {
      id: "todo",
      title: "Todo",
      color: "blue",
      cards: [
        { id: "1", title: "Create initial project plan" },
        { id: "2", title: "Design landing page" },
        { id: "3", title: "Review codebase structure" },
      ],
    },
    {
      id: "progress",
      title: "In Progress",
      color: "orange",
      cards: [
        { id: "4", title: "Implement authentication" },
        { id: "5", title: "Set up database schema" },
        { id: "6", title: "Fix navbar bugs" },
      ],
    },
    {
      id: "done",
      title: "Done",
      color: "green",
      cards: [
        { id: "7", title: "Organize project repository" },
        { id: "8", title: "Write API documentation" },
      ],
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);

  /* ===== SAME FUNCTIONS ===== */
  const addCard = (columnId: string) => {
    const title = prompt("Enter card title");
    if (!title) return;

    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [...col.cards, { id: Date.now().toString(), title }],
            }
          : col,
      ),
    );
  };

  const deleteCard = (columnId: string, cardId: string) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          : col,
      ),
    );
  };

  const onDragStart = (
    e: React.DragEvent,
    cardId: string,
    fromColumn: string,
  ) => {
    e.dataTransfer.setData("cardId", cardId);
    e.dataTransfer.setData("fromColumn", fromColumn);
  };

  const onDrop = (e: React.DragEvent, toColumn: string) => {
    const cardId = e.dataTransfer.getData("cardId");
    const fromColumn = e.dataTransfer.getData("fromColumn");
    if (!cardId || fromColumn === toColumn) return;

    let movedCard: any = null;

    const updated = columns.map((col) => {
      if (col.id === fromColumn) {
        return {
          ...col,
          cards: col.cards.filter((c) => {
            if (c.id === cardId) {
              movedCard = c;
              return false;
            }
            return true;
          }),
        };
      }
      return col;
    });

    setColumns(
      updated.map((col) =>
        col.id === toColumn && movedCard
          ? { ...col, cards: [...col.cards, movedCard] }
          : col,
      ),
    );
  };

  return (
    <div className="board">
      {columns.map((col) => (
        <Column
          key={col.id}
          column={col}
          addCard={addCard}
          deleteCard={deleteCard}
          onDragStart={onDragStart}
          onDrop={onDrop}
          editingId={editingId}
          setEditingId={setEditingId}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
}
