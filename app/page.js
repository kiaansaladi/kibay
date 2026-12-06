"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  async function loadNotes() {
    if (!supabase) {
      setStatus("nokeys");
      return;
    }
    const { data, error } = await supabase
      .from("notes")
      .select("id, text, created_at")
      .order("created_at", { ascending: false });
    if (error) {
      setError(error.message);
      setStatus("error");
      return;
    }
    setNotes(data);
    setStatus("ready");
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function addNote() {
    const clean = text.trim();
    if (!clean || !supabase) return;
    setError("");
    const { error } = await supabase.from("notes").insert({ text: clean });
    if (error) {
      setError(error.message);
      return;
    }
    setText("");
    loadNotes();
  }

  return (
    <main className="wrap">
      <header>
        <h1>Kibay</h1>
        <p className="lead">A tiny test site. Write a note and it is saved in Supabase.</p>
      </header>

      <section className="composer">
        <label htmlFor="note">Your note</label>
        <textarea
          id="note"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type anything, for example: my first deployed site"
        />
        <button onClick={addNote} disabled={!text.trim() || status === "nokeys"}>
          Save note
        </button>
        {error && <p className="msg error">Could not save: {error}</p>}
      </section>

      <section>
        <h2>Saved notes</h2>
        {status === "loading" && <p className="msg">Loading notes...</p>}
        {status === "nokeys" && (
          <p className="msg error">
            Supabase keys are missing. Add NEXT_PUBLIC_SUPABASE_URL and
            NEXT_PUBLIC_SUPABASE_ANON_KEY, then redeploy.
          </p>
        )}
        {status === "error" && <p className="msg error">Could not load notes: {error}</p>}
        {status === "ready" && notes.length === 0 && (
          <p className="msg">No notes yet. Save the first one above.</p>
        )}
        <ul className="notes">
          {notes.map((n) => (
            <li key={n.id}>
              <p>{n.text}</p>
              <time>{new Date(n.created_at).toLocaleString()}</time>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
