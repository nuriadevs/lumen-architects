import Image from "next/image";
import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/animations/fade-in";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ProjectInfoDialog } from "@/components/projects/project-info-dialog";
import { animationDelays } from "@/lib/constants/animations";
import { projects } from "@/lib/data/projects";

export default function ProjectsSection() {
  const t = useTranslations("projectsSection");
  const a11y = useTranslations("accessibility.projectsSection");

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="w-full bg-background px-(--gutter) py-20 text-foreground md:py-28"
    >
      {/* Section introduction */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <FadeIn className="min-w-0 max-w-7xl">
          <h2 id="projects-title" className="section-title">
            {t("title")}
          </h2>
        </FadeIn>

        <FadeIn delay={animationDelays.short} className="max-w-lg">
          <p className="text-pretty leading-relaxed text-lumen-muted">
            {t("description")}
          </p>
        </FadeIn>
      </div>

      {/* Projects gallery */}
      <ul className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-16">
        {projects.map((project, index) => (
          <li key={project.id} className="min-w-0">
            {/* Project photograph */}
            <div className="group relative aspect-4/5 overflow-hidden bg-lumen-stone">
              <ImageReveal
                delay={(index % 3) * animationDelays.short}
                className="absolute inset-0 overflow-hidden"
              >
                <Image
                  src={project.image}
                  alt={a11y(`images.${project.id}`)}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                />
              </ImageReveal>

              {/* Project category */}
              <p className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-sm text-foreground">
                {t(`categories.${project.category}`)}
              </p>
            </div>

            {/* Project information */}
            <div className="mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-serif text-item">
                  {t(`items.${project.id}.title`)}
                </h3>

                <p className="mt-1 text-sm text-lumen-muted">
                  {t(`items.${project.id}.location`)}, {project.year}
                </p>
              </div>

              <ProjectInfoDialog
                title={t(`items.${project.id}.title`)}
                meta={`${t(`categories.${project.category}`)} · ${t(`items.${project.id}.location`)}, ${project.year}`}
                details={t(`items.${project.id}.details`)}
                specs={[
                  {
                    label: t("specs.year"),
                    value: String(project.year),
                  },
                  {
                    label: t("specs.area"),
                    value: `${project.area} m²`,
                  },
                  {
                    label: t("specs.duration"),
                    value: t("specs.months", {
                      count: project.months,
                    }),
                  },
                  {
                    label: t("specs.scope"),
                    value: t(`items.${project.id}.scope`),
                  },
                  {
                    label: t("specs.materials"),
                    value: t(`items.${project.id}.materials`),
                  },
                ]}
                openLabel={t("moreInfo")}
                closeLabel={t("close")}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
