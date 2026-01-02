import { useEffect, useState } from "react";

const NoteModal = ({ isOpen, onClose, onSave, existingNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✅ Correct place to sync props → state
  useEffect(() => {
    if (!isOpen) return;

    if (existingNote) {
      // Edit mode
      setTitle(existingNote.title || "");
      setContent(existingNote.content || "");
    } else {
      // New note mode
      setTitle("");
      setContent("");
    }
  }, [existingNote, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({ title, content });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6">
        
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {existingNote ? "Edit Note" : "New Note"}
        </h2>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
          rows={8}
          className="w-full px-4 py-2 border rounded-lg resize-none focus:ring-2 focus:ring-yellow-400 focus:outline-none"
        />

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
