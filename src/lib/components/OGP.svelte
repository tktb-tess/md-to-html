<script lang="ts">
  import { BASE_URL } from '#lib/modules/const.ts';
  import { asset } from '$app/paths';

  interface Props {
    readonly title: string;
    readonly path: string;
    readonly description?: string;
  }

  const { title, path, description = title }: Props = $props();
  const pageURL = $derived(new URL(path, BASE_URL).href);
  const linkCardURL = asset('link-card.png');
</script>

<svelte:head>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={pageURL} />
  <meta property="og:site_name" content={title} />
  <meta property="og:image" content={linkCardURL} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={linkCardURL} />
  <title>{title}</title>
</svelte:head>
