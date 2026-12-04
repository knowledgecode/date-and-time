import { expect, test, describe } from 'vitest';
import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import type { TimeZone } from '@/zone.ts';

const importModules = async (path: string) => {
  const items = await readdir(path, { recursive: true, withFileTypes: true });
  const modules: { name: string; module: TimeZone }[] = [];

  for (const item of items) {
    if (item.isFile()) {
      const file = join(item.parentPath, item.name);

      modules.push({
        name: relative(path, file).replace(/\.ts$/, ''),
        module: (await import(join('../../', file)) as { default: TimeZone }).default
      });
    }
  }
  return modules;
};

describe('Timezones', async () => {
  const modules = await importModules('src/timezones/');

  for (const { name, module } of modules) {
    test.concurrent(name, () => {
      expect(typeof module === 'object').toBe(true);

      expect('zone_name' in module).toBe(true);
      expect(module.zone_name).toBe(name);

      expect('gmt_offset' in module).toBe(true);
      expect(Array.isArray(module.gmt_offset)).toBe(true);
    });
  }
});
