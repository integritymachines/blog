// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from "remark-math";
import temml from "temml"
import rehypeMathML from "@daiji256/rehype-mathml";
import { articleLinks } from './scripts/article-links.mjs';
import { generatePostVersions } from './scripts/post-versions.mjs';

generatePostVersions();

const base = '/blog/';

// https://astro.build/config
export default defineConfig({
	site: 'https://integritymachines.github.io',
	base,
	redirects: {
		'/impressum': `${base}legal/`,
		'/posts/world-peace-impossibility-conjecture': `${base}posts/wpic/`,
	},
	markdown: {
		remarkPlugins: [remarkMath, [articleLinks, { base }]],
		rehypePlugins: [[rehypeMathML, {
			macros: temml.definePreamble(`
				\\renewcommand{\\reals}{\\mathbf{R}}
				\\newcommand{\\diag}{\\mathbf{diag}}
				\\newcommand{\\E}{\\mathbf{E}}
			`)
		}]],
		shikiConfig: {
			themes: {
				light: 'rose-pine-dawn',
				dark: 'rose-pine',
			}
		}
	},
});
