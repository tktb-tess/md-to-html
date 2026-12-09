<script lang="ts">
  import Toast from '#lib/components/Toast.svelte';
  import MdToHtml from '#lib/components/MdToHtml.svelte';
  import HtmlToMd from '#lib/components/HtmlToMd.svelte';
  import OGP from '#lib/components/OGP.svelte';

  const title = 'HTML ⇄ Markdown';
  const subTitle = 'HTML と Markdown の変換';

  type Mode = 'md-to-html' | 'html-to-md';
  let mode = $state<Mode>('md-to-html');
</script>

<svelte:head>
  <title>{title} | {subTitle}</title>
</svelte:head>

<OGP {title} description={subTitle} path={'/'} />

<Toast />
<div class="__container">
  <header>
    <hgroup class="__title">
      <h1>{title}</h1>
      <p>〜 {subTitle} 〜</p>
    </hgroup>
  </header>
  <aside class="l-side"></aside>
  <main>
    <section class="__select-mode" aria-labelledby="select-a-mode">
      <h3 id="select-a-mode">Select a mode</h3>
      <div class="btn-group">
        <div class="btn-item">
          <input
            id="mode-mtoh"
            type="radio"
            name="mode"
            value="md-to-html"
            bind:group={mode}
          />
          <label for="mode-mtoh" class="btn-theme-1">Markdown → HTML</label>
        </div>
        <div class="btn-item">
          <input
            id="mode-htom"
            type="radio"
            name="mode"
            value="html-to-md"
            bind:group={mode}
          />
          <label for="mode-htom" class="btn-theme-1">HTML → Markdown</label>
        </div>
      </div>
    </section>
    {#if mode === 'md-to-html'}
      <MdToHtml />
    {:else}
      <HtmlToMd />
    {/if}
  </main>
  <aside class="r-side"></aside>
</div>

<style lang="postcss">
  @reference '#style/app.css';

  @layer components {
    .__container {
      @apply max-lg:flow-root lg:grid;

      grid-template-areas:
        'h h h'
        'l m r';

      grid-template-columns:
        minmax(min(var(--spacing-min-side), 50%), 1fr)
        minmax(0, var(--spacing-max-main))
        minmax(min(var(--spacing-min-side), 50%), 1fr);

      grid-template-rows: auto 1fr;
    }

    header {
      grid-area: h;
      @apply flow-root bg-side;
    }

    main {
      grid-area: m;
      @apply grid gap-8 py-8 bg-main px-gutter min-block-lvh text-center;
    }

    .l-side {
      grid-area: l;
      @apply flow-root bg-side;
    }

    .r-side {
      grid-area: r;
      @apply flow-root bg-side;
    }

    .__title {
      @apply flex flex-col gap-2 text-center
        *:max-inline-full text-balance my-8;
    }

    .btn-group {
      @apply flex justify-center gap-4 flex-wrap;
    }

    .btn-item {
      @apply block;

      > input {
        @apply appearance-none sr-only;
      }

      > label {
        @apply block cursor-pointer;
      }

      > input:checked + label {
        @apply bg-accent text-textinv;
      }

      > input:focus-visible + label {
        @apply outline outline-text;
      }
    }

    .__select-mode {
      @apply flex flex-col gap-4;
    }
  }
</style>
