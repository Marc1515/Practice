import { useEffect, useState } from "react";

type SaveStatus = "idle" | "saving" | "saved";

export default function AutoSaveNotes() {
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes !== null) {
      setNotes(savedNotes);
    }
  }, []);

  function handleNotes(value: string) {
    setNotes(value);
    setStatus("saving");
  }

  useEffect(() => {
    if (status !== "saving") {
      return;
    }

    const timeout = setTimeout(() => {
      localStorage.setItem("notes", notes);
      setStatus("saved");
    }, 1000);

    return () => {
      clearTimeout(timeout);
    };
  }, [notes, status]);

  return (
    <div>
      <textarea
        value={notes}
        onChange={(event) => {
          handleNotes(event.target.value);
        }}
      />

      <p>
        {status === "idle"
          ? "Start typing..."
          : status === "saving"
            ? "Saving..."
            : "Saved"}
      </p>
    </div>
  );
}
