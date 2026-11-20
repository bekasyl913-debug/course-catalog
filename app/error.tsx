"use client";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main><div className="eyebrow">CONNECTION ISSUE</div><h1>Courses could not be loaded.</h1><p className="intro">Please try again in a moment.</p><button onClick={reset}>Try again</button></main>;
}
