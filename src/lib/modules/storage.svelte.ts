import * as D from 'devalue';
import {
  compressString,
  decompressString,
} from '@tktb-tess/util-fns/compression';
import { onMount } from 'svelte';

export const runeStorage = <T>(
  initValue: T,
  key: string,
): {
  current: T;
  update: (f: (old: T) => T) => void;
} => {
  let val = $state(initValue);
  let inited = $state(false);
  let id: ReturnType<typeof setTimeout> | undefined;

  onMount(async () => {
    try {
      const v = localStorage.getItem(key);

      if (v != null) {
        val = D.parse(await decompressString(v)) as T;
      }
    } catch (e) {
      console.error(e);
    } finally {
      inited = true;
    }
  });

  $effect(() => {
    if (!inited) return;
    const _val = val;

    id = setTimeout(async () => {
      try {
        const com = await compressString(D.stringify(_val));
        localStorage.setItem(key, com);
      } catch (e) {
        console.error(e);
      } finally {
        id = undefined;
      }
    }, 100);

    return () => clearTimeout(id);
  });

  return {
    get current(): T {
      return val;
    },
    set current(newVal) {
      val = newVal;
    },
    update(f) {
      val = f(val);
    },
  };
};
