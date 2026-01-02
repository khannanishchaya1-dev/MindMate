import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { fetchNotes,createNote,updateNote,searchNotes } from "../features/notes/notesSlice";
import { useEffect, useState } from "react";
import NoteModal from "../components/NoteModal";
import { deleteNote } from "../features/notes/notesSlice";
import toast from "react-hot-toast";
import { fetchFolders,createFolder } from "../features/folder/folderSlice";


const Notes = () => {
  const dispatch = useDispatch();
  const { notes, searchResults, isLoading } = useSelector(
  (state) => state.notes
);
  const [isModalOpen, setIsModalOpen] = useState(false);
const [selectedNote, setSelectedNote] = useState(null);
const [newFolderName, setNewFolderName] = useState("");
const [showFolderInput, setShowFolderInput] = useState(false);

const [search, setSearch] = useState("");
const { folders } = useSelector((state) => state.folders);

useEffect(() => {
  dispatch(fetchNotes());
  dispatch(fetchFolders())
  console.log("New Ui triggers")
}, [dispatch]);
useEffect(() => {
  if (search.trim() === "") {
    dispatch(fetchNotes());
  } else {
    const delay = setTimeout(() => {
      dispatch(searchNotes(search));
    }, 400); // debounce

    return () => clearTimeout(delay);
  }
}, [search, dispatch]);
const listToRender = search.trim() === "" ? notes : searchResults;


  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col">
      
      {/* Top Navbar */}
      <div className="h-16 bg-white shadow-sm flex items-center justify-between px-6">
        <h1 className="text-2xl font-bold text-yellow-700">
          MindMate
        </h1>

        <div className="flex items-center gap-4">
         <input
  type="text"
  placeholder="Search notes..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none w-64"
/>


          <button
            onClick={() => dispatch(logout())}
            className="text-sm font-medium text-gray-600 hover:text-red-500"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r p-4">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">
            FOLDERS
          </h2>
          <ul className="space-y-2">
            <li className="px-3 py-2 rounded-lg bg-yellow-100 text-yellow-700 font-medium cursor-pointer">
              All Notes
            </li>
            {folders.map((folder)=>
             <li key={folder._id} className="px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer">
             {folder.name}
            </li>
            )}
            
          </ul>

          <button
  onClick={() => setShowFolderInput(true)}
  className="mt-6 w-full text-sm text-yellow-600 font-medium hover:underline"
>
  + Add Folder
</button>

{showFolderInput && (
  <div className="mt-3">
    <input
      type="text"
      placeholder="Folder name"
      value={newFolderName}
      onChange={(e) => setNewFolderName(e.target.value)}
      className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none"
    />

    <div className="flex gap-2 mt-2">
      <button
        onClick={() => {
          if (!newFolderName.trim()) {
            toast.error("Folder name required");
            return;
          }

          dispatch(createFolder(newFolderName))
            .unwrap()
            .then(() => {
              toast.success("Folder created");
              setNewFolderName("");
              setShowFolderInput(false);
            })
            .catch((err) => toast.error(err));
        }}
        className="flex-1 bg-yellow-500 text-white text-sm py-1.5 rounded-lg hover:bg-yellow-600"
      >
        Create
      </button>

      <button
        onClick={() => {
          setShowFolderInput(false);
          setNewFolderName("");
        }}
        className="flex-1 text-sm py-1.5 rounded-lg border"
      >
        Cancel
      </button>
    </div>
  </div>
)}

        </aside>

        {/* Notes Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              My Notes
            </h2>

            <button
  onClick={() => {
    console.log("Opening NEW note, selectedNote =", selectedNote);
    setSelectedNote(null);
    setIsModalOpen(true);
  }}
  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
>
  + New Note
</button>

          </div>

          {isLoading ? (
            <p>Loading notes...</p>
          ) : notes.length === 0 ? (
            <p className="text-gray-500">No notes yet</p>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {listToRender.map((note) => (
  <div
    key={note._id}
    onClick={() => {
      setSelectedNote(note);
      setIsModalOpen(true);
    }}
    className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition cursor-pointer"
  >
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-semibold text-gray-800 mb-1">
          {note.title}
        </h3>
        <p className="text-sm text-gray-600">
          {note.summary || "No summary"}
        </p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent edit modal
          if (confirm("Delete this note?")) {
            
           
            dispatch(deleteNote(note._id))
  .unwrap()
  .then(() => toast.success("Note deleted"))
  .catch((err) => toast.error(err));

          }
        }}
        className="text-red-500 text-sm hover:underline"
      >
        Delete
      </button>
    </div>
  </div>
))}

            </div>
          )}
        </main>
      </div>
      <NoteModal
  key={selectedNote?._id || "new"}   // 🔥 THIS IS THE FIX
  isOpen={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    setSelectedNote(null);          
  }}
  existingNote={selectedNote}
  onSave={(data) => {
    if (selectedNote) {
      dispatch(updateNote({ id, noteData: data }))
  .unwrap()
  .then(() => toast.success("Note updated"))
  .catch((err) => toast.error(err));

    } else {
      dispatch(createNote(data)).unwrap()
  .then(() => {toast.success("Note created");console.log("saved")})
  .catch((err) => toast.error(err));
    }

    setIsModalOpen(false);
    setSelectedNote(null);
  }}
/>



    </div>
  );
};

export default Notes;
