import { ResultsClient } from "@/components/results/ResultsClient";

type ResultsPageProps = {
  searchParams: {
    session?: string;
  };
};

export default function ResultsPage({ searchParams }: ResultsPageProps) {
  return <ResultsClient sessionId={searchParams.session} />;
}
