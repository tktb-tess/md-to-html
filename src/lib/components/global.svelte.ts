import { SvelteMap } from 'svelte/reactivity';

export type ToastType = 'info' | 'warning' | 'caution' | 'ok';

export interface Toast {
  text: string;
  duration: number;
  type: ToastType;
  timeoutID: ReturnType<typeof setTimeout>;
}

const __BRAND__ = Symbol('toast-id');

type ID = string & { readonly [__BRAND__]: unknown };

const getId = () => {
  return crypto.randomUUID() as ID;
};

export const toasts = new SvelteMap<ID, Toast>();

export const addToast = (text: string, duration: number, type: ToastType) => {
  const id = getId();

  const timeoutID = setTimeout(() => {
    dismissToast(id);
  }, duration);

  toasts.set(id, { text, duration, timeoutID, type });
};

export const dismissToast = (id: ID) => {
  const t = toasts.get(id);
  if (!t) return;
  clearTimeout(t.timeoutID);
  toasts.delete(id);
};
