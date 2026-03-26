import { notFound } from "next/navigation";
import { PracticeClient } from "@/components/practice/PracticeClient";
import { isPartId } from "@/lib/toeic-data";

type PracticePageProps = {
  params: Promise<{ part: string }>;
  searchParams: Promise<{
    mode?: string;
    ids?: string;
  }>;
};

export default async function PracticePage({ params, searchParams }: PracticePageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  if (!isPartId(resolvedParams.part)) {
    notFound();
  }

  return (
    <PracticeClient
      part={resolvedParams.part}
      mode={resolvedSearchParams.mode}
      ids={resolvedSearchParams.ids}
    />
  );
}
