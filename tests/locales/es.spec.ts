import { testLocale } from './helper.ts';
import lo from '@/locales/es.ts';

const locale = {
  MMMM: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  MMM: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
  dddd: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  ddd: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
  dd: ['do', 'lu', 'ma', 'mi', 'ju', 'vi', 'sá'],
  A: ['AM', 'PM'],
  AA: ['A.M.', 'P.M.'],
  a: ['am', 'pm'],
  aa: ['a.m.', 'p.m.']
};

testLocale(lo, locale);
