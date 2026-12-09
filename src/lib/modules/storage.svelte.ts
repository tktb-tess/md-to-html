import * as D from 'devalue';
import {
  compressString,
  decompressString,
} from '@tktb-tess/util-fns/compression';
import { onMount } from 'svelte';

export type StorageType = 'localStorage' | 'sessionStorage';

export const runeStorage = <T>(
  initValue: T,
  key: string,
  type: StorageType = 'localStorage',
): {
  current: T;
  update: (f: (old: T) => T) => void;
} => {
  let val = $state(initValue);
  let inited = $state(false);
  let id: ReturnType<typeof setTimeout> | undefined;

  onMount(async () => {
    try {
      let v: string | null;

      if (type === 'localStorage') {
        v = localStorage.getItem(key);
      } else {
        v = sessionStorage.getItem(key);
      }

      if (v != null) {
        val = D.parse(await decompressString(v)) as T;
      }
    } catch (e) {
      console.error(e);
      console.error('failed to get item');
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

        if (type === 'localStorage') {
          localStorage.setItem(key, com);
        } else {
          sessionStorage.setItem(key, com);
        }
      } catch (e) {
        console.error(e);
        console.error('failed to set item');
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
