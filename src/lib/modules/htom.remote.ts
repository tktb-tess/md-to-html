import { unified } from 'unified';
import remarkStringify from 'remark-stringify';
import rehypeRemark from 'rehype-remark';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import rehypeParse from 'rehype-parse';
import { query, form } from '$app/server';
import * as v from 'valibot';
import { error } from '@sveltejs/kit';

const processor = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeSanitize)
  .use(rehypeRemark)
  .use(remarkGfm)
  .use(remarkStringify, {
    bullet: '-',
    bulletOther: '+',
    rule: '-',
  });

export const htmlToMd = query(v.string(), async (htmlText) => {
  const v = await processor.process(htmlText);
  return { mdText: v.toString() };
});

const schema = v.object({ htmlText: v.string() });

export const htmlToMdForm = form(schema, async ({ htmlText }) => {
  try {
    const v = await processor.process(htmlText);
    return { mdText: v.toString() };
  } catch (e) {
    console.error(e);
    error(400, e instanceof Error ? e.message : 'unidentified');
  }
});
