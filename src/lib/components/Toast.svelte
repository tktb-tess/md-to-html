<script lang="ts">
  import { toasts, dismissToast } from './global.svelte';
</script>

{#if toasts.size > 0}
  <div class="__toast-root">
    {#each toasts as [key, toast] (key)}
      <div
        class="__toast-elem {(() => {
          switch (toast.type) {
            case 'info': {
              return 'bg-blue-600';
            }
            case 'warning': {
              return 'bg-red-600';
            }
            case 'caution': {
              return 'bg-yellow-600';
            }
            case 'ok': {
              return 'bg-green-600';
            }
          }
        })()}"
      >
        <p>{toast.text}</p>
        <button
          aria-label="通知を閉じる"
          class="__dismiss-btn"
          onclick={(ev) => {
            ev.preventDefault();
            dismissToast(key);
          }}
        >
        </button>
      </div>
    {/each}
  </div>
{/if}

<style lang="postcss">
  @reference '#style/app.css';

  @layer components {
    .__toast-root {
      @apply fixed z-toast inset-0 grid gap-2 pbe-4 pe-4 place-content-end-safe
        pointer-events-none;
    }

    .__toast-elem {
      @apply grid gap-2 p-4 inline-80 max-inline-lvw animate-toast
        pointer-events-auto bg-main rounded leading-none border text-white;
      grid-template-columns: auto 1rem;
    }

    .__dismiss-btn {
      @apply grid place-content-center;

      &::before,
      &::after {
        content: '';
        @apply col-span-full row-span-full inline-4 border-b-2 border-current;
      }

      &::before {
        @apply rotate-45;
      }

      &::after {
        @apply -rotate-45;
      }
    }
  }
</style>
