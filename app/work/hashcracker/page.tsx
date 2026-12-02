import ProjectCaseStudy, { projectMetadata } from "@/components/ProjectCaseStudy";

export const metadata = projectMetadata("hashcracker");

export default function Page() {
  return <ProjectCaseStudy id="hashcracker" />;
}
