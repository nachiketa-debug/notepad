type NoteCardProps = {
  title: string;
  note: string;
  index: number;
  deleteHandler: (index: number) => void;
};

const CARD_COLORS = [
  "from-purple-600 to-indigo-700",
  "from-pink-500 to-rose-600",
  "from-blue-500 to-cyan-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
];

const NoteCard = ({ title, note, index, deleteHandler }: NoteCardProps) => {
  const gradient = CARD_COLORS[index % CARD_COLORS.length];

  return (
    <div
      className={`bg-gradient-to-br ${gradient} rounded-2xl p-5 flex flex-col justify-between shadow-lg w-56 min-h-36 group transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl`}
    >
      <div>
        <h3 className="text-white font-bold text-base truncate mb-1">{title}</h3>
        <p className="text-white/80 text-sm line-clamp-3 leading-relaxed">{note}</p>
      </div>

      <button
        onClick={() => deleteHandler(index)}
        className="mt-4 self-end text-xs text-white/70 hover:text-red-300 hover:bg-white/10 px-3 py-1 rounded-lg transition-all duration-150 border border-white/20"
      >
        🗑 Delete
      </button>
    </div>
  );
};

export default NoteCard;
