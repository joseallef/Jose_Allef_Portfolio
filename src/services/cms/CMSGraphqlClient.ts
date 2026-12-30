import { GraphQLClient, gql as GraphQLTag } from 'graphql-request'
import { ICms } from './type'

export const gql = GraphQLTag

const TIMEOUT = 8000
const ONE_HOUR = 3600

export const CMSGraphQLClient = () => {
  const TOKEN = process.env.DATO_CMS_TOKEN
  const DatoCMSUrl = 'https://graphql.datocms.com/'

  const client = new GraphQLClient(DatoCMSUrl, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
    // Guarda a resposta por uma hora, para não consultar o CMS a cada visita
    fetch: (url, options) => fetch(url, { ...options, next: { revalidate: ONE_HOUR } }),
  })

  return {
    async query(query: string) {
      const data: ICms = await client.request({ document: query, signal: AbortSignal.timeout(TIMEOUT) });
      return data;
    },
  }
}
