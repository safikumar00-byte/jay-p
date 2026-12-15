import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllNotes, getNoteBySlug } from "@/lib/content";
import { NoteDetailClient } from "@/components/pages/notes/NoteDetailClient";

interface NoteDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const notes = getAllNotes();
  return notes.length > 0 ? notes.map((note) => ({ slug: note.slug })) : [{ slug: "empty" }];
}

export async function generateMetadata({
  params,
}: NoteDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    return { title: "Note Not Found | V Sunil Kumar Reddy" };
  }
  return {
    title: note.seo.title,
    description: note.seo.description,
  };
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return <NoteDetailClient note={note} allNotes={getAllNotes()} />;
}
