import type { Metadata } from "next";
import { getAllNotes, getSeoMetadata } from "@/lib/content";
import { NotesClient } from "@/components/pages/notes/NotesClient";

const notesSeo = getSeoMetadata().routes.notes;

export const metadata: Metadata = {
  title: notesSeo.title,
  description: notesSeo.description,
};

export default function NotesPage() {
  return <NotesClient notes={getAllNotes()} />;
}
