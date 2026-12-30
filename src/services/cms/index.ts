import { keepLastVersion } from '@services/keepLastVersion'
import { CMSGraphQLClient, gql } from './CMSGraphqlClient'
import { ICmsProject, ICmsProjectResponse } from './type'

const query = gql`
  query {
    allPageProjects {
      img {
        id
        url
      }
      title
      description
      link
    }
  }
`

// Projeto sem título ou link fica de fora, para um cadastro incompleto não derrubar a página
export const toProjects = (items: ICmsProjectResponse[] | null): ICmsProject[] =>
  (items ?? []).flatMap(({ title, link, description, img }) =>
    title && link
      ? [{ title, link, description: description ?? '', imageUrl: img?.[0]?.url ?? null }]
      : []
  )

export const getProjectsContent = async (): Promise<ICmsProject[]> => {
  try {
    const { allPageProjects } = await CMSGraphQLClient().query(query)
    return toProjects(allPageProjects)
  } catch (error) {
    console.error('Erro ao buscar projetos no DatoCMS:', error instanceof Error ? error.message : error)
    keepLastVersion(error)
    return []
  }
}
