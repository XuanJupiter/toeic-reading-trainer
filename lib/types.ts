export type PartId = "part5" | "part6" | "part7";

export type OptionKey = "A" | "B" | "C" | "D";

export type Passage = {
  title?: string;
  subtitle?: string;
  body: string;
};

export type ToeicQuestion = {
  id: string;
  part: PartId;
  groupId?: string;
  question: string;
  options: Record<OptionKey, string>;
  correctAnswer: OptionKey;
  explanation: string;
  passage?: Passage;
};

export type PartMeta = {
  id: PartId;
  label: string;
  shortLabel: string;
  description: string;
  focus: string;
};

export type AnswerMap = Record<string, OptionKey | undefined>;

export type PracticeMode = "standard" | "review" | "mistakes";

export type SessionResult = {
  sessionId: string;
  part: PartId;
  mode: PracticeMode;
  elapsedSeconds: number;
  submittedAt: string;
  score: number;
  total: number;
  accuracy: number;
  incorrectIds: string[];
  answers: Record<string, OptionKey | null>;
  questions: ToeicQuestion[];
};

export type NotebookEntry = {
  questionId: string;
  part: PartId;
  question: string;
  selectedAnswer: OptionKey | null;
  correctAnswer: OptionKey;
  explanation: string;
  passageTitle?: string;
  updatedAt: string;
};
