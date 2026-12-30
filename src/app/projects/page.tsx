import { MainProject } from '@components/commons/MainProject';
import { WrapperMain } from '@components/commons/Main';
import { PageHeader } from '@components/commons/PageHeader';
import { ProjectCard } from '@components/commons/ProjectCard';
import { StudyProjects } from '@components/screens/Projects/StudyProjects';
import { otherProjects } from '@content/home';
import { getProjectsContent } from '@services/cms';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projetos',
  description: 'Projetos de José Allef: Lugar Certo, AssinarPDF, site de casamento e projetos de estudo.',
  alternates: { canonical: '/projects' },
};

const normalizeUrl = (url: string) => url.replace(/\/+$/, '');
const highlightedLinks = otherProjects.map(({ link }) => normalizeUrl(link));

export default async function Projects() {
  const cmsProjects = await getProjectsContent();
  const studyProjects = cmsProjects.filter(({ link }) => !highlightedLinks.includes(normalizeUrl(link)));

  return (
    <WrapperMain>
      <PageHeader title="Projetos" description="Projetos que criei por conta própria e os que fiz para estudar." />

      <div className="w-full">
        <MainProject headingLevel="h2" />
        <div className="my-10 grid gap-12 md:mb-20 md:mt-14 md:grid-cols-2 md:gap-8 lg:gap-12">
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} project={project} headingLevel="h2" />
          ))}
        </div>
      </div>

      {studyProjects.length > 0 && <StudyProjects projects={studyProjects} />}
    </WrapperMain>
  );
}
