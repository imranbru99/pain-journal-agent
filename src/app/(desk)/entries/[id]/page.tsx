import { EntryDetail } from "@/components/entry-detail";

export const metadata = { title: "Margin line" };

export default async function EntryPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  return <EntryDetail id={id} surface="desk" searchParams={searchParams} />;
}
