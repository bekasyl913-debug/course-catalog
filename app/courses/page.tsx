import { getJson } from "@/lib/api";
type Course = { id: string; title: string; description: string; credits: number; level: string; likes: number };
export default async function CoursesPage() {
  const courses = await getJson<Course[]>("/courses");
  return <main><div className="eyebrow">EXPLORE THE CATALOG</div><h1>Build your next skill.</h1><p className="intro">Six courses. A foundation for modern web development.</p><div className="catalog">{courses.map(c=><article key={c.id}><span className="level">{c.level}</span><h2>{c.title}</h2><p>{c.description}</p><div className="meta">{c.credits} credits <span>{c.likes} likes</span></div></article>)}</div></main>;
}
