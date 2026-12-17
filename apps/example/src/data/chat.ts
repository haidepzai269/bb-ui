export type ChatAttachment = {
  name: string;
  size: string;
  kind: "document" | "image";
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
  attachments?: ChatAttachment[];
  liked?: boolean;
};

export const chatMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    text: "Can you summarise last quarter's churn report and tell me what changed since Q2?",
    time: "09:12",
    attachments: [
      { name: "churn-report-q3.pdf", size: "1.8 MB", kind: "document" },
      { name: "retention-chart.png", size: "214 KB", kind: "image" },
    ],
  },
  {
    id: "m2",
    role: "assistant",
    text: "Churn fell from 4.1% to 3.2%. Most of the drop comes from the annual plan, where cancellations nearly halved after the onboarding change in August.",
    time: "09:12",
    liked: true,
  },
  {
    id: "m3",
    role: "assistant",
    text: "Two things went the other way: the Starter plan lost 11 more teams than in Q2, and support tickets mentioning pricing grew by a third.",
    time: "09:12",
  },
  {
    id: "m4",
    role: "user",
    text: "Which of those should we look at first?",
    time: "09:14",
  },
  {
    id: "m5",
    role: "assistant",
    text: "Start with Starter. It is the larger group, and most of its cancellations happen in the first 14 days, so a change to the first-week emails is cheap to test.",
    time: "09:14",
  },
];

/** Replies the demo composer cycles through. */
export const chatReplies = [
  "Good question. I would test a shorter first-week email series against the current one for two weeks.",
  "I can draft the three emails and a short test plan if you like.",
  "One caution: the sample is small, so treat the first results as a hint, not a verdict.",
];
