import { command } from '$app/server';
import { error } from '@sveltejs/kit';

import { unified } from 'unified';
import remarkStringify from 'remark-stringify';
import rehypeRemark from 'rehype-remark';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import rehypeParse from 'rehype-parse';
import * as v from 'valibot';

const HToM = unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeSanitize)
  .use(rehypeRemark)
  .use(remarkGfm)
  .use(remarkStringify, {
    bullet: '-',
    bulletOther: '+',
    rule: '-',
  })
  .freeze();

export const htmlToMd = command(v.string(), async (htmlText) => {
  try {
    const v = await HToM.process(htmlText);
    return { mdText: v.toString() };
  } catch (e) {
    console.error(e);
    error(500, e instanceof Error ? e.message : 'unidentified');
  }
});
