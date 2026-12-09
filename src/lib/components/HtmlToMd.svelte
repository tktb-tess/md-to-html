<script lang="ts">
  import { htmlToMd } from '#lib/remotes/htom.remote.ts';
  import { addToast } from '#lib/components/global.svelte.ts';
  import { runeStorage } from '#lib/modules/storage.svelte.ts';

  const name = 'html-to-md';
  const input = runeStorage('', 'htom_input');
  let output = $state('');

  const convert = async () => {
    const { mdText } = await htmlToMd(input.current);
    output = mdText;
  };
</script>

<section aria-labelledby={name}>
  <h2 id={name}>HTML → Markdown</h2>

  <div class="__area-1">
    <label for="{name}-input">HTML</label>
    <textarea id="{name}-input" bind:value={input.current}></textarea>
  </div>

  <div class="__btns">
    <button
      type="button"
      class="btn-theme-1 __btn"
      onclick={(ev) => {
        ev.preventDefault();
        input.current = '';
      }}
    >
      消去
    </button>
    <button
      type="button"
      class="btn-theme-1 __btn"
      onclick={async (ev) => {
        ev.preventDefault();
        await convert();
      }}
    >
      変換
    </button>
  </div>

  <p>↓↓↓</p>

  <div class="__area-1">
    <label for="{name}-parsed">Parsed Markdown</label>
    <textarea id="{name}-parsed" value={output} readonly></textarea>
  </div>

  <button
    class="btn-theme-1 __btn"
    type="button"
    onclick={(ev) => {
      ev.preventDefault();
      navigator.clipboard.writeText(output).then(
        () => addToast('Successfully copied!', 3000, 'info'),
        (e) => {
          console.error(e);
          addToast('Failed to copy', 3000, 'warning');
        },
      );
    }}
  >
    クリップボードにコピー
  </button>
</section>

<style lang="postcss">
  @reference '#style/app.css';

  @layer components {
    section {
      @apply grid gap-4;
    }

    .__area-1 {
      @apply flex flex-col gap-2 inline-full;
    }

    textarea {
      @apply scrollbar-thin;
    }

    .__btns {
      @apply flex justify-center-safe gap-4;
    }

    .__btn {
      @apply justify-self-center-safe;
    }
  }
</style>
