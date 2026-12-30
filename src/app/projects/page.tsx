import { MainProject } from '@components/commons/MainProject';
import { WrapperMain } from '@components/commons/Main';
import { PageHeader } from '@components/commons/PageHeader';
import { ProjectCard } from '@components/commons/ProjectCard';
import { StudyProjects } from '@components/screens/Projects/StudyProjects';
import { StudyProjectsSkeleton } from '@components/screens/Projects/StudyProjectsSkeleton';
import { otherProjects } from '@content/home';
import { getPageMetadata } from '@content/metadata';
import { Suspense } from 'react';

export const metadata = getPageMetadata({
  title: 'Projetos',
  description: 'Projetos de José Allef: Lugar Certo, AssinarPDF, site de casamento e projetos de estudo.',
  path: '/projects',
});

// Refaz a página no máximo uma vez por hora
export const revalidate = 3600;

export default function Projects() {
  return (
    <WrapperMain>
      <PageHeader title="Projetos" description="Projetos que criei por conta própria e os que fiz para estudar." />

      <div className="w-full">
        <MainProject headingLevel="h2" eagerImages />
        <div className="my-10 grid grid-cols-1 gap-12 md:mb-20 md:mt-14 md:grid-cols-2 md:gap-8 lg:gap-12">
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} project={project} headingLevel="h2" />
          ))}
        </div>
      </div>

      <Suspense fallback={<StudyProjectsSkeleton />}>
        <StudyProjects />
      </Suspense>
    </WrapperMain>
  );
}
