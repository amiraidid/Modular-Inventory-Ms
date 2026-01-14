import { AsyncLocalStorage } from 'async_hooks';

export type RequestContext = {
  requestId?: string;
  userId?: string;
};

const storage = new AsyncLocalStorage<RequestContext>();

export function runWithContext<T>(ctx: RequestContext, fn: () => T): T {
  return storage.run(ctx, fn);
}

export function getContext(): RequestContext {
  return storage.getStore() ?? {};
}

export function setContextValue<K extends keyof RequestContext>(key: K, value: RequestContext[K]) {
  const store = storage.getStore();
  if (store) {
    store[key] = value;
  }
}
