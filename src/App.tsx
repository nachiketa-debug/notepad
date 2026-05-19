import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";

const App = () => {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [arr, setArr] = useState<{ title: string; note: string }[]>([]);

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    const copyNote = [...arr];
    copyNote.push({ title, note });
    setArr(copyNote);
    setTitle('');
    setNote('');
    console.log(arr);
  };

  const deleteHandler = (index: number) => {
    const copyNote = [...arr];
    copyNote.splice(index, 1);
    setArr(copyNote);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white">
      {/* Top bar */}
      <header className="border-b border-white/10 px-10 py-5 flex items-center gap-3">
        <span className="text-2xl">🗒️</span>
        <span className="text-xl font-bold tracking-tight">NoteKeeper</span>
        <span className="ml-auto text-sm text-white/40">{arr.length} note{arr.length !== 1 ? 's' : ''}</span>
      </header>

      <main className="flex flex-col items-center gap-10 px-6 py-12">
        {/* Form */}
        <NoteForm
          title={title}
          note={note}
          setTitle={setTitle}
          setNote={setNote}
          submitHandler={submitHandler}
        />

        {/* Notes grid */}
        {arr.length > 0 ? (
          <section className="w-full max-w-4xl">
            <h2 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-5">Your Notes</h2>
            <div className="flex flex-wrap gap-5">
              {arr.map((item, index) => (
                <NoteCard
                  key={index}
                  index={index}
                  title={item.title}
                  note={item.note}
                  deleteHandler={deleteHandler}
                />
              ))}
            </div>
          </section>
        ) : (
          <p className="text-white/30 text-sm mt-4">No notes yet. Add one above ☝️</p>
        )}
      </main>
    </div>
  );
};

export default App;