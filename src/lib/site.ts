/**
 * Global site configuration for Andy's World.
 * Edit these values rather than hard-coding them in components.
 */
export const site = {
  name: "Andy's World",
  tagline: 'Design & Technology · innovation · physics · making',
  author: 'Andrés Forero',
  role: 'Head of Design & Technology — Marymount School, Medellín',
  description:
    "Student-facing Design & Technology lessons by Andrés Forero — organised by grade, term and week.",

  /** Link out to Andy's separate exam-grader project. */
  examsUrl:
    'https://workwebsitesmixed.github.io/exam-grader/grader.html?src=https://script.google.com/macros/s/AKfycbyeQbG1xIFVgK6XNeZ1iECYOBll4rv4zrICDPMcj2xGQwhUNvPhkGJN-gAWD4D5M9KeDQ/exec',
  examsLabel: 'Exams',

  /** Submissions (student uploads): the homework-api Cloudflare Worker (see
   *  ../Homework/PLAN.md; the internal names keep "homework"). The Submissions
   *  page signs students in and uploads to it; lesson pages ask it,
   *  without sign-in, whether their assignment is open. */
  submissionsApi: 'https://homework-api.marymount-medellin.workers.dev',
  submissionsLabel: 'Submissions',
  /** Google sign-in client (identity only). Shared with exam-grader; its authorised
   *  origins are https://workwebsitesmixed.github.io and http://localhost:8000. */
  googleClientId: '878760918876-psduvcg9tsudtggqoqk0cf02n63d5mou.apps.googleusercontent.com',
} as const;
