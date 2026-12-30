import { Section } from '@components/commons/Section';
import { otherProjects } from '@content/home';
import { getProjectsContent } from '@services/cms';
import { StudyProjectItem } from '../StudyProjectItem';

const normalizeUrl = (url: string) => url.replace(/\/+$/, '');
const highlightedLinks = otherProjects.map(({ link }) => normalizeUrl(link));

export const StudyProjects = async () => {
  const cmsProjects = await getProjectsContent();
  const projects = cmsProjects.filter(({ link }) => !highlightedLinks.includes(normalizeUrl(link)));

  if (projects.length === 0) return null;

  return (
    <Section id="estudo" title="Projetos de estudo">
      <ul className="divide-y divide-border border-t border-border">
        {projects.map((project) => (
          <StudyProjectItem key={project.title} project={project} />
        ))}
      </ul>
    </Section>
  );
};
