import { command } from '$app/server';
import { error } from '@sveltejs/kit';

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import rehypeStringify from 'rehype-stringify';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import * as v from 'valibot';

const MToH = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSanitize)
  .use(rehypeStringify)
  .freeze();

export const mdToHtml = command(v.string(), async (mdText) => {
  try {
    const v = await MToH.process(mdText);
    return { htmlText: v.toString() };
  } catch (e) {
    console.error(e);
    error(500, e instanceof Error ? e.message : 'unidentified');
  }
});
