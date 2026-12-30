import { find } from '@/plugin.ts';
import type { CompiledObject, ParserPluginOptions, ParserPluginObject } from '@/plugin.ts';

export const parser = {
  dddd (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getDayOfWeekList({ style: 'long', compiledObj, ignoreCase: options.ignoreCase });
    return find(array, str, options);
  },

  ddd (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getDayOfWeekList({ style: 'short', compiledObj, ignoreCase: options.ignoreCase });
    return find(array, str, options);
  },

  dd (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getDayOfWeekList({ style: 'narrow', compiledObj, ignoreCase: options.ignoreCase });
    return find(array, str, options);
  }
} satisfies ParserPluginObject;
