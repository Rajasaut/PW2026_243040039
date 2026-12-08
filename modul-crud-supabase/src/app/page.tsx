import { Suspense } from "react";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

async function NotesSection() {
  const notes = await getNotes();

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-sm">
        Daftar Catatan Tersimpan ({notes.length})
      </h2>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">Belum ada catatan di database.</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="border p-4 rounded space-y-2">
            <span className="inline-block bg-gray-200 text-gray-800 text-xs px-2 py-0.5 rounded">
              {note.category}
            </span>

            <form action={updateNote} className="space-y-2">
              <input type="hidden" name="id" value={note.id} />
              <input
                name="title"
                defaultValue={note.title}
                className="w-full font-semibold border-b pb-1 text-sm"
              />
              <textarea
                name="content"
                defaultValue={note.content}
                className="w-full text-sm border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
              >
                Simpan Perubahan
              </button>
            </form>

            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button
                type="submit"
                className="text-red-600 text-xs underline"
              >
                Hapus Catatan
              </button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      <form action={createNote} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>
        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <select
          name="category"
          defaultValue="Umum"
          className="w-full border p-2 rounded text-sm"
        >
          <option value="Kuliah">Kuliah</option>
          <option value="Pribadi">Pribadi</option>
          <option value="Umum">Umum</option>
        </select>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Catatan
        </button>
      </form>

      <Suspense
        fallback={
          <p className="text-sm text-gray-500">Memuat catatan...</p>
        }
      >
        <NotesSection />
      </Suspense>
    </main>
  );
}