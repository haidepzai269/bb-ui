export type Project = {
  id: string;
  name: string;
  owner: string;
  updated: string;
};

export const initialProjects: Project[] = [
  { id: "p1", name: "Website redesign", owner: "Ada Lovelace", updated: "2 hours ago" },
  { id: "p2", name: "Mobile app", owner: "Grace Hopper", updated: "Yesterday" },
  { id: "p3", name: "Billing migration", owner: "Alan Turing", updated: "3 days ago" },
];

export const visibilities = [
  { value: "private", label: "Only me" },
  { value: "team", label: "My team" },
  { value: "public", label: "Anyone with the link" },
];
