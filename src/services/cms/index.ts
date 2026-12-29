import { CMSGraphQLClient, gql } from './CMSGraphqlClient'
import { ICmsProject } from './type'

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

export const getProjectsContent = async (): Promise<ICmsProject[]> => {
  try {
    const { allPageProjects } = await CMSGraphQLClient().query(query)
    return allPageProjects
  } catch (error) {
    // Sem o CMS, a página continua no ar com os projetos principais
    console.error('Erro ao buscar projetos no DatoCMS:', error instanceof Error ? error.message : error)
    return []
  }
}
