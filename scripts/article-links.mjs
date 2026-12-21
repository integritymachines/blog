import { visit } from 'unist-util-visit';

// Resolve paths from posts/<slug>.md for both current and archived editions.
export function articleLinks({ base }) {
  return tree => visit(tree, ['link', 'image', 'definition'], node => {
    if (/^(?:[a-z]+:|\/|#)/i.test(node.url)) return;
    const { pathname, search, hash } = new URL(node.url, 'https://github.com/posts/');
    const post = /^\/posts\/([a-z0-9-]+)\.md$/.exec(pathname);
    if (post) node.url = base + 'posts/' + post[1] + '/';
    else if (pathname.startsWith('/public/')) node.url = base + pathname.slice('/public/'.length);
    else node.url = 'https://github.com/integritymachines/blog/blob/master' + pathname;
    node.url += search + hash;
  });
}
