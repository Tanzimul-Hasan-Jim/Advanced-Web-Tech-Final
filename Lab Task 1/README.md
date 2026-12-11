# Lab Task 1: Student Dashboard

This is my first React lab project. It displays a small student directory with a few summary details at the top of the page.

Each student card shows a name, ID, major, GPA, credits, and current courses. I made `StudentCard`, `CourseTag`, and `StatBadge` as separate components so the same pieces can be reused. The data is in `src/data/students.js`, and the page layout and colors are in `src/dashboard.css`.

## Run the project

Install the packages and start Vite from this folder:

```sh
npm ci
npm run dev
```

Open the local address shown in the terminal. To make a production build, run `npm run build`.

## Project files

- `src/App.jsx` puts the header, summary, and student cards together.
- `src/components/` contains the dashboard components.
- `src/data/students.js` contains the sample student information.
- `src/dashboard.css` contains the styles and responsive layout.
- `tests/dashboard.spec.js` contains the browser checks for the page.

The student names and information are sample data for the lab.
