import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@devunity/ui";
import type { ProjectSummary } from "@devunity/types";
import { SiteHeader } from "../../components/site-header";
import { getPaginated } from "../../lib/api";

export const metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getPaginated<ProjectSummary>("/api/v1/projects");

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Badge>Project Showcase</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white">Approved DevUnity projects</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Architecture, tech stack, contributors, GitHub links, deployments, docs, comments, likes,
          and bookmarks are managed through the project workflow.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {(projects?.items ?? []).map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="neutral">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {projects?.items.length === 0 || !projects ? (
          <Card className="mt-8">
            <CardContent className="py-10 text-center text-sm text-slate-400">
              No approved projects are published yet.
            </CardContent>
          </Card>
        ) : null}
      </section>
    </main>
  );
}
