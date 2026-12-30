export interface ICmsProject {
  title: string;
  description: string;
  link: string;
  imageUrl: string | null;
}

// O CMS devolve null nos campos que ficaram vazios
export interface ICmsProjectResponse {
  img: { id: number; url: string }[] | null;
  title: string | null;
  description: string | null;
  link: string | null;
}

export interface ICms {
  allPageProjects: ICmsProjectResponse[] | null;
}
