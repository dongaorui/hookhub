export type Category =
  | "Notification"
  | "Tool"
  | "Workflow"
  | "Integration"
  | "Other";

export interface Hook {
  id: string;
  name: string;
  category: Category;
  description: string;
  githubUrl: string;
  author: string;
  tags: string[];
}
