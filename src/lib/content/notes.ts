import note1 from "@/content/notes/note-1.json";
import note2 from "@/content/notes/note-2.json";
import note3 from "@/content/notes/note-3.json";
import note4 from "@/content/notes/note-4.json";
import type { NoteContent } from "./types";

const RAW_NOTE_CONTENT: NoteContent[] = [
  note1,
  note2,
  note3,
  note4,
] as NoteContent[];

function validateNoteRecords(records: NoteContent[]): NoteContent[] {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const note of records) {
    if (!note.id || !note.slug || !note.title) {
      throw new Error(`Invalid note entry missing required fields: ${note.id}`);
    }
    if (seenIds.has(note.id)) {
      throw new Error(`Duplicate note ID detected: ${note.id}`);
    }
    if (seenSlugs.has(note.slug)) {
      throw new Error(`Duplicate note slug detected: ${note.slug}`);
    }
    seenIds.add(note.id);
    seenSlugs.add(note.slug);
  }

  return records;
}

const PUBLISHED_NOTE_SLUGS = new Set<string>();

const VALIDATED_NOTES = validateNoteRecords(
  RAW_NOTE_CONTENT.filter((n) => PUBLISHED_NOTE_SLUGS.has(n.slug))
);

export function getAllNotes(): NoteContent[] {
  return VALIDATED_NOTES;
}

export function getNoteBySlug(slug: string): NoteContent | undefined {
  return VALIDATED_NOTES.find((n) => n.slug === slug);
}

export function getRelatedNotes(slug: string, limit = 3): NoteContent[] {
  return VALIDATED_NOTES.filter((n) => n.slug !== slug).slice(0, limit);
}
