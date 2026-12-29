import { SITE_URL } from '@content/site';
import { MetadataRoute } from 'next';

const routes = ['', '/projects', '/repository', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${SITE_URL}${route}` }));
}
