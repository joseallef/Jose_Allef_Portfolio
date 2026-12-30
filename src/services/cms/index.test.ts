import { toProjects } from '.';

const complete = { title: 'Projeto', link: 'https://exemplo.com', description: 'Texto', img: [{ id: 1, url: 'https://exemplo.com/a.png' }] };

describe('toProjects', () => {
  it('ignora projetos sem título ou link', () => {
    expect(toProjects([{ ...complete, link: null }, { ...complete, title: null }])).toEqual([]);
  });

  it('aceita projeto sem imagem e sem descrição', () => {
    expect(toProjects([{ ...complete, img: null, description: null }])).toEqual([
      { title: 'Projeto', link: 'https://exemplo.com', description: '', imageUrl: null },
    ]);
  });

  it('aceita resposta vazia do CMS', () => {
    expect(toProjects(null)).toEqual([]);
  });
});
