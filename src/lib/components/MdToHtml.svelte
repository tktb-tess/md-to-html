<script lang="ts">
  import { mdToHtmlForm } from '#lib/modules/mtoh.remote.ts';
  import { addToast } from './global.svelte';
  import { runeStorage2 } from '#lib/modules/storage.svelte.ts';

  const name = 'md-to-html';
  const input = runeStorage2('', 'mtoh_input');
  const output = $derived(mdToHtmlForm.result?.htmlText ?? '');
</script>

<section aria-labelledby={name}>
  <h2 id={name}>Markdown → HTML</h2>

  <form class="__area-1" {...mdToHtmlForm}>
    <label for="{name}-input">Markdown</label>
    <textarea
      id="{name}-input"
      bind:value={input.current}
      {...mdToHtmlForm.fields.mdText.as('text')}></textarea>
    <div class="__btns">
      <button class="btn-theme-1 __btn" type="reset">消去</button>
      <button class="btn-theme-1 __btn" type="submit">変換</button>
    </div>
  </form>

  <p>↓↓↓</p>

  <div class="__area-1">
    <label for="{name}-parsed">Parsed HTML</label>
    <textarea id="{name}-parsed" readonly value={output}></textarea>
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
