type CardType = {
  id: string;
  title: string;
};

type ColumnType = {
  id: string;
  color: string;
  cards: CardType[];
};

type Props = {
  card: CardType;
  column: ColumnType;
  deleteCard: (colId: string, cardId: string) => void;
  onDragStart: (e: React.DragEvent, cardId: string, fromColumn: string) => void;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
};

export default function Card({
  card,
  column,
  deleteCard,
  onDragStart,
  editingId,
  setEditingId,
  setColumns,
}: Props) {
  return (
    <div
      className={`card left-${column.color}`}
      draggable
      onDragStart={(e) => onDragStart(e, card.id, column.id)}
    >
      {editingId === card.id ? (
        <input
          defaultValue={card.title}
          autoFocus
          onBlur={(e) => {
            const value = e.target.value;

            setColumns((cols) =>
              cols.map((c) =>
                c.id === column.id
                  ? {
                      ...c,
                      cards: c.cards.map((cd) =>
                        cd.id === card.id ? { ...cd, title: value } : cd,
                      ),
                    }
                  : c,
              ),
            );

            setEditingId(null);
          }}
        />
      ) : (
        <span onDoubleClick={() => setEditingId(card.id)}>{card.title}</span>
      )}

      <span className="delete" onClick={() => deleteCard(column.id, card.id)}>
        🗑
      </span>
    </div>
  );
}
