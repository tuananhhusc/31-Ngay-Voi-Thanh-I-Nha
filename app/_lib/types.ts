export interface TableData {
  headers: string[];
  rows: string[][];
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "blockquote"; text: string; attribution?: string }
  | { type: "table"; caption?: string; data: TableData }
  | { type: "subheading"; text: string };

export interface Section {
  id: string;
  title: string;
  content: ContentBlock[];
}

export interface TocItem {
  id: string;
  label: string;
  children?: TocItem[];
}
