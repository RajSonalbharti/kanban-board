import Card from "./Card";
import { ColumnType } from "./Board";

type Props = {
  column: ColumnType;
  addCard: (id: string) => void;
  deleteCard: (colId: string, cardId: string) => void;
  onDragStart: any;
  onDrop: any;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  setColumns: any;
};

export default function Column({
  column,
  addCard,
  deleteCard,
  onDragStart,
  onDrop,
  editingId,
  setEditingId,
  setColumns,
}: Props) {
  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className={`column-header ${column.color}`}>
        <span>
          {column.title} <small>{column.cards.length}</small>
        </span>
        <button onClick={() => addCard(column.id)}>+</button>
      </div>

      <div className="add-card" onClick={() => addCard(column.id)}>
        + Add Card
      </div>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          column={column}
          deleteCard={deleteCard}
          onDragStart={onDragStart}
          editingId={editingId}
          setEditingId={setEditingId}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
}
