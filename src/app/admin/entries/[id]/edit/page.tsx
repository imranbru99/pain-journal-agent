import { EntryEditor } from "@/components/entry-editor";

export const metadata = { title: "Edit line" };

export default async function AdminEditEntryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EntryEditor id={id} surface="admin" />;
}
