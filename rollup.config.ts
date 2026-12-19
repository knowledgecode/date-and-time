import type { Plugin } from 'rollup';
import alias from '@rollup/plugin-alias';
import esbuild from 'rollup-plugin-esbuild';
import terser from '@rollup/plugin-terser';
import { dts } from 'rollup-plugin-dts';
import { globSync } from 'node:fs';
import { resolve } from 'node:path';

const outputDir = (input: string) => input.replace(/^src/, 'dist').replace(/\/[^/]*$/, '');
const replacePath = (input: string) => input.replace(/(^src\/|\.ts$)/g, '');
const entries = (pattern: string) => Object.fromEntries(globSync(pattern).map(input => [replacePath(input), input]));

const fixCjsDefaultInterop = (): Plugin => ({
  name: 'fix-cjs-default-interop',
  renderChunk: (code, _chunk, outputOptions) => {
    if (outputOptions.format !== 'cjs') {
      return null;
    }
    return {
      code: `${code}Object.defineProperty(module.exports, 'default', { value: module.exports, enumerable: false });\n`,
      map: null
    };
  }
});

const src = alias({ entries: [{ find: '@', replacement: resolve(import.meta.dirname, 'src') }] });

// Each entry: the input, its output directory, and whether the modules have a default export.
const inputs: [input: string | Record<string, string>, dir: string, hasDefault?: boolean][] = [
  ['src/index.ts', 'dist'],
  ['src/plugin.ts', 'dist'],
  ['src/timezone.ts', 'dist'],
  [entries('src/numerals/**/*.ts'), 'dist', true],
  ...globSync('src/locales/**/*.ts').map((input): [string, string, boolean] => [input, outputDir(input), true]),
  ...globSync('src/plugins/**/*.ts').map((input): [string, string] => [input, outputDir(input)]),
  [entries('src/timezones/**/*.ts'), 'dist', true]
];

const ts = () => {
  const plugins = [src, esbuild({ target: 'es2021' }), terser()];

  return inputs.map(([input, dir, hasDefault]) => ({
    input,
    output: [
      { dir, format: 'es' },
      { dir, format: 'cjs', entryFileNames: '[name].cjs' }
    ],
    plugins: hasDefault ? [...plugins, fixCjsDefaultInterop()] : plugins
  }));
};

const types = () => {
  const plugins = [src, dts()];
  const cjsExportEquals = (): Plugin => ({
    name: 'cjs-dts-export-equals',
    renderChunk: (code) => code.replace(/export \{ (\w+) as default \};\n?$/, 'export = $1;\n')
  });

  return inputs.map(([input, dir]) => ({
    input,
    output: [
      { dir },
      { dir, entryFileNames: '[name].d.cts', plugins: [cjsExportEquals()] }
    ],
    plugins
  }));
};

export default (args: Record<string, string>) => {
  if (args['config-ts']) {
    return ts();
  }
  if (args['config-types']) {
    return types();
  }
  return [...ts(), ...types()];
};
