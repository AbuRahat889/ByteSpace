import CourseDetailsPage from "@/components/CourseDetails/CourseDetailsPage";
import { getCourseBySlug } from "@/constants/CourseData";
import { notFound } from "next/navigation";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseBySlug(id);

  if (!course) notFound();

  return <CourseDetailsPage course={course} />;
}
