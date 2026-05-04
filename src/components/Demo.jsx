import { useState, useEffect, useRef } from "react";

export default function SmartJournal() {
  const [note, setNote] = useState("");
  const [saveStatus, setSaveStatus] = useState("Saved"); // 'Saved', 'Saving...', or 'Waiting...'
  
  const editorRef = useRef(null);

  // EFFECT 1: Load saved data & Auto-focus (Runs ONCE on mount)
  useEffect(() => {
    // 1. Grab saved note from browser memory
    const savedNote = localStorage.getItem("my_smart_journal");
    if (savedNote) {
      setNote(savedNote);
    }
    
    // 2. Use the Ref to instantly focus the text box so they can start typing
    if (editorRef.current) {
      editorRef.current.focus();
    }
  }, []);

  // EFFECT 2: The Auto-Save Engine (Runs every time 'note' changes)
  useEffect(() => {
    // If the note is completely empty at the start, don't trigger a save
    if (note === "") return;

    setSaveStatus("Waiting to save...");

    // THE ACTION: Set a timer to save after 1 second
    const timeoutId = setTimeout(() => {
      localStorage.setItem("my_smart_journal", note);
      setSaveStatus("Saved");
    }, 1000);

    // THE CLEANUP: If the user types another letter before 1 second is up, 
    // destroy the old timer so we don't save half-finished words!
    return () => clearTimeout(timeoutId);
    
  }, [note]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-10 font-sans">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Area */}
        <div className="flex justify-between items-end mb-4">
          <h1 className="text-3xl font-bold text-blue-400">Smart Journal</h1>
          
          {/* Dynamic Save Status Indicator */}
          <span className={`text-sm font-mono px-3 py-1 rounded-full ${
            saveStatus === "Saved" ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"
          }`}>
            {saveStatus}
          </span>
        </div>

        {/* The Text Editor */}
        <textarea
          ref={editorRef} // Attach the ref here!
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Start typing your thoughts here... Don't worry, we auto-save!"
          className="w-full h-96 bg-gray-800 text-gray-100 p-6 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none shadow-2xl text-lg leading-relaxed"
        />
        
        <div className="mt-4 text-gray-500 text-sm">
          Try refreshing the page. Your notes will still be here!
        </div>
      </div>
    </div>
  );
}