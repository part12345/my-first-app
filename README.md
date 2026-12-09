This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab 2: Dynamic Project Pages

### 1. Why do we `await params` in Next.js 16?
In Next.js 16, `params` is asynchronous. We use `await` to get the route values, such as the project slug, before using them.

### 2. When does `loading.tsx` show, and when does `error.tsx` show?
`loading.tsx` appears while the project page is waiting to load. `error.tsx` appears when an error happens while loading the project page.

### 3. Why must `error.tsx` start with `"use client"`?
It must be a Client Component because it uses interactive features, such as the Try again button and its click event.


## Student
John Patrick Gallego

## My Projects
- BiteBuddy
- Job Application Tracker
- Personal Task Tracker
- Arduino Smoke and Temperature Detector


## Lab 3: Searchable Projects Page

### 1. Which of your files are Client Components, and why?
`app/projects/project-search.tsx` is a Client Component because it uses `useState` and `onChange` to filter the projects while I type. `app/projects/[slug]/favorite-button.tsx` is also a Client Component because it uses `useState` and a click event to change the button text. `app/projects/error.tsx` is a Client Component because the error screen has an interactive Try again button.

### 2. Why is your `/projects` page not a Client Component?
The `/projects` page only reads the project data and passes it to the search component. It does not need state or browser events, so it can remain a Server Component.

### 3. How does the list get from the server page to the search box?
The server page imports the `projects` array from `lib/projects.ts` and passes it to `ProjectSearch` using the `projects` prop. The search component receives this plain project data and filters it in the browser as I type.

### Lab 3 Screenshots
Add these two screenshots to the `screenshots` folder before submitting:
1. `projects-search.png` — show the Projects page with text entered in the search box and the browser address bar visible.
2. `project-favorite.png` — show a project page with the Favorite button visible and the browser address bar visible.
