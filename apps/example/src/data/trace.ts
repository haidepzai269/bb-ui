export type TraceStep = {
  id: string;
  kind: "read" | "search" | "edit" | "command" | "test";
  title: string;
  duration: string;
  detail: string;
  /** The step ends in an error when the run gets to it. */
  fails?: boolean;
};

export const traceSteps: TraceStep[] = [
  {
    id: "s1",
    kind: "search",
    title: "Search for the failing test",
    duration: "0.4s",
    detail: 'grep -rn "formats the invoice total" src/\nsrc/billing/invoice.test.ts:42',
  },
  {
    id: "s2",
    kind: "read",
    title: "Read src/billing/invoice.ts",
    duration: "0.1s",
    detail: "212 lines. The total is rounded with Math.round before the tax is added.",
  },
  {
    id: "s3",
    kind: "edit",
    title: "Edit src/billing/invoice.ts",
    duration: "0.3s",
    detail:
      "- const total = Math.round(subtotal) + tax;\n+ const total = Math.round((subtotal + tax) * 100) / 100;",
  },
  {
    id: "s4",
    kind: "test",
    title: "Run the invoice tests",
    duration: "2.1s",
    detail:
      "FAIL src/billing/invoice.test.ts\n  expected 119.99\n  received 120\n1 failed, 14 passed",
    fails: true,
  },
  {
    id: "s5",
    kind: "edit",
    title: "Edit src/billing/invoice.test.ts",
    duration: "0.2s",
    detail: "The test fixture used a rounded price. Updated it to 119.99.",
  },
  {
    id: "s6",
    kind: "command",
    title: "Run the full suite",
    duration: "6.8s",
    detail: "Test files  23 passed\nTests       212 passed",
  },
];
