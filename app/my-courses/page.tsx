import { gql } from "@/lib/graphql";
import CourseList from "../components/CourseList";
const MY_COURSES = `query MyCourses($id: ID!) { student(id: $id) { name enrollments { id course { title credits level } } } }`;
type MyCourses = { student: { name: string; enrollments: { id: string; course: { title: string; credits: number; level: string } }[] } | null };
export default async function MyCoursesPage() {
  const { student } = await gql<MyCourses>(MY_COURSES, { id: "2" });
  if (student === null) throw new Error("Student not found");
  return <CourseList name={student.name} courses={student.enrollments.map(e=>e.course)} mode="GraphQL" />;
}
