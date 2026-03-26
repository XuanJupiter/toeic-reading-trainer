import { notFound } from "next/navigation";
import { PracticeClient } from "@/components/practice/PracticeClient";
import { isPartId } from "@/lib/toeic-data";

type PracticePageProps = {
  params: { part: string };
  searchParams: {
    mode?: string;
    ids?: string;
  };
};

export default function PracticePage({ params, searchParams }: PracticePageProps) {
  if (!isPartId(params.part)) {
    notFound();
  }

  return <PracticeClient part={params.part} mode={searchParams.mode} ids={searchParams.ids} />;
}
