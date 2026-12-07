import { unified } from 'unified';
import remarkParse from 'remark-parse';
import rehypeStringify from 'rehype-stringify';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import { query, form } from '$app/server';
import * as v from 'valibot';
import { error } from '@sveltejs/kit';

const MToH = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSanitize)
  .use(rehypeStringify)
  .freeze();

export const mdToHtml = query(v.string(), async (mdText) => {
  try {
    const v = await MToH.process(mdText);
    return { htmlText: v.toString() };
  } catch (e) {
    console.error(e);
    error(400, e instanceof Error ? e.message : 'unidentified');
  }
});

const schema = v.object({ mdText: v.string() });

export const mdToHtmlForm = form(schema, async ({ mdText }) => {
  try {
    const v = await MToH.process(mdText);
    return { htmlText: v.toString() };
  } catch (e) {
    console.error(e);
    error(400, e instanceof Error ? e.message : 'unidentified');
  }
});

