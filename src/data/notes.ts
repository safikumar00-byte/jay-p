import {
  getAllNotes,
  getNoteBySlug as getContentNoteBySlug,
  type NoteContent,
  type NoteSectionBlock,
} from "@/lib/content";

export type NoteSection = NoteSectionBlock;
export type NoteItem = NoteContent;

export const NOTE_ITEMS: NoteItem[] = getAllNotes();

export function getNoteBySlug(slug: string): NoteItem | undefined {
  return getContentNoteBySlug(slug);
}
