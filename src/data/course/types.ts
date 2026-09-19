export interface CBlock {
  h: string;
  p?: string[];
  ul?: string[];
  code?: string;
  note?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  blocks: CBlock[];
}

export interface CourseModule {
  title: string;
  summary: string;
  lessons: Lesson[];
}
