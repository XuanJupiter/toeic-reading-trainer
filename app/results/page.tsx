import { ResultsClient } from "@/components/results/ResultsClient";

type ResultsPageProps = {
  searchParams: Promise<{
    session?: string;
  }>;
};

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const resolvedSearchParams = await searchParams;

  return <ResultsClient sessionId={resolvedSearchParams.session} />;
}
