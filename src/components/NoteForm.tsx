type NoteFormProps = {
  title: string;
  note: string;
  setTitle: (v: string) => void;
  setNote: (v: string) => void;
  submitHandler: (e: React.FormEvent) => void;
};

const NoteForm = ({ title, note, setTitle, setNote, submitHandler }: NoteFormProps) => {
  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col gap-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl w-full max-w-lg"
    >
      <h1 className="text-2xl font-bold text-white tracking-tight mb-1">📝 My Notes</h1>

      <input
        type="text"
        placeholder="Note title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition"
      />

      <textarea
        placeholder="Write your note here..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        required
        rows={4}
        className="bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
      />

      <button
        type="submit"
        className="bg-purple-600 hover:bg-purple-500 active:scale-95 transition-all duration-150 text-white font-semibold py-3 rounded-xl shadow-lg shadow-purple-900/40"
      >
        + Add Note
      </button>
    </form>
  );
};

export default NoteForm;
