import { keepLastVersion } from '@services/keepLastVersion';
import { IRepoGit, IUserGit } from '@services/types';

const API_URL = 'https://api.github.com/users/joseallef';
const ONE_HOUR = 3600;
const TIMEOUT = 8000;

const request = async <T,>(path: string): Promise<T> => {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };

  // Opcional: aumenta o limite de consultas do GitHub
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers,
    next: { revalidate: ONE_HOUR },
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`);

  return response.json();
};

// Ignora descrições que só repetem o nome do repositório
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const cleanDescription = (name: string, description: string | null) =>
  description && !simplify(name).includes(simplify(description)) ? description : null;

export const getGithubData = async () => {
  try {
    const [user, repositories] = await Promise.all([
      request<IUserGit>(''),
      request<IRepoGit[]>('/repos?per_page=100&sort=pushed'),
    ]);

    // Repositórios próprios, com os que têm descrição primeiro
    const ownRepositories = repositories
      .filter((repo) => !repo.fork)
      .map((repo) => ({ ...repo, description: cleanDescription(repo.name, repo.description) }))
      .sort((a, b) => Number(Boolean(b.description)) - Number(Boolean(a.description)))
      .map(({ id, name, html_url, homepage, language, description, stargazers_count, fork }) => ({
        id, name, html_url, homepage, language, description, stargazers_count, fork,
      }));

    return { user, repositories: ownRepositories };
  } catch (error) {
    console.error('Erro ao buscar dados do GitHub:', error instanceof Error ? error.message : error);
    keepLastVersion(error);
    return null;
  }
};
