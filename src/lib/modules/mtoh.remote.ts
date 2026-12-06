import { unified } from 'unified';
import remarkParse from 'remark-parse';
import rehypeStringify from 'rehype-stringify';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import { query } from '$app/server';
import * as v from 'valibot';
import { Ok, Err } from './result';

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
    return { htmlText: Ok(v.toString()) };
  } catch (e) {
    console.error(e);
    
    if (e instanceof Error) {
      const { name, message } = e;
      return Err({ name, message });
    } 
    return Err({ name: 'UnidentifiedError' });
  }
});
