<script lang="ts">
  import { mdToHtml } from '#lib/modules/mtoh.remote.ts';
  import { addToast } from './global.svelte';
  import { runeStorage } from '#lib/modules/storage.svelte.ts';

  const name = 'md-to-html';
  const [getInput, setInput] = runeStorage('mtoh_input', '');
  let output = $state('');
</script>

<section aria-labelledby={name}>
  <h2 id={name}>Markdown → HTML</h2>
  <div class="__area-1">
    <label for="{name}-input">Markdown</label>
    <textarea id="{name}-input" bind:value={getInput, setInput}></textarea>
  </div>
  <div class="__btns">
    <button
      class="btn-theme-1 __btn"
      onclick={(ev) => {
        ev.preventDefault();
        setInput('');
      }}
    >
      消去
    </button>
    <button
      class="btn-theme-1 __btn"
      onclick={async (ev) => {
        ev.preventDefault();

        const { htmlText } = await mdToHtml(getInput());
        output = htmlText;
      }}
    >
      変換
    </button>
  </div>
  <p>↓↓↓</p>
  <div class="__area-1">
    <label for="{name}-parsed">Parsed HTML</label>
    <textarea id="{name}-parsed" value={output} readonly></textarea>
  </div>
  <button
    class="btn-theme-1 __btn"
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
  @reference '#style';

  @layer components {
    section {
      @apply grid gap-4;
    }

    .__area-1 {
      @apply flex flex-col gap-1 inline-full;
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
