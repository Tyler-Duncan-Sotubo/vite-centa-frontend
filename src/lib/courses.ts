import { slugify } from "./slug.ts";

/** Where a course sits on the Learning page, so the menu can point straight at it. */
export const courseId = (title: string) => `course-${slugify(title)}`;
