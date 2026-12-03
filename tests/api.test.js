import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('un login rechazado no cierra sesión, pero un 401 protegido sí', async () => {
  const source = await readFile(new URL('../src/services/api.js', import.meta.url), 'utf8');
  const moduleSource = source.replace('import.meta.env.VITE_API_URL', "'https://example.test/api'");
  const { kirokuApi } = await import(`data:text/javascript;base64,${Buffer.from(moduleSource).toString('base64')}`);
  const originals = Object.fromEntries(
    ['window', 'localStorage', 'fetch'].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)])
  );
  const originalWarn = console.warn;
  let token = 'token-anterior';
  let unauthorized = 0;
  const events = new EventTarget();
  events.addEventListener('auth:unauthorized', () => { unauthorized += 1; });

  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: events });
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: () => token, removeItem: () => { token = null; } },
    });
    globalThis.fetch = async () => ({
      status: 401, ok: false, json: async () => ({ mensaje: 'Credenciales inválidas' }),
    });
    console.warn = () => {};

    await assert.rejects(kirokuApi.login('usuario@example.test', 'incorrecta'), /Credenciales inválidas/);
    assert.equal(token, 'token-anterior');
    assert.equal(unauthorized, 0);
    await assert.rejects(kirokuApi.getMiPerfil(), /Credenciales inválidas/);
    assert.equal(token, null);
    assert.equal(unauthorized, 1);
  } finally {
    console.warn = originalWarn;
    for (const [name, descriptor] of Object.entries(originals)) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  }
});
