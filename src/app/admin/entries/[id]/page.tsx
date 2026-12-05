import { EntryDetail } from "@/components/entry-detail";

export const metadata = { title: "Line" };

export default async function AdminEntryPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  return <EntryDetail id={id} surface="admin" searchParams={searchParams} />;
}
