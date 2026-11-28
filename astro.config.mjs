// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from "remark-math";
import temml from "temml"
import rehypeMathML from "@daiji256/rehype-mathml";
import { generatePostVersions } from './scripts/post-versions.mjs';

generatePostVersions();

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.integritymachines.com',
	redirects: {
		'/impressum': '/legal/',
		'/posts/world-peace-impossibility-conjecture': '/posts/wpic/',
	},
	markdown: {
		remarkPlugins: [remarkMath],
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
