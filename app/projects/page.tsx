import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/sections/ProjectBrowser";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: site.projects.pageText };

export default function ProjectsPage() {
  return <ProjectBrowser />;
}
