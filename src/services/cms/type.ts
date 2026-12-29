export interface ICmsProject {
  img: {
    id: number;
    url: string;
  }[];
  title: string;
  description: string;
  link: string;
}

export interface ICms {
  allPageProjects: ICmsProject[];
}
