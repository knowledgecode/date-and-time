const numeral = '۰۱۲۳۴۵۶۷۸۹';
const array = numeral.split('');
const map = Object.fromEntries(array.map((char, index) => [char, String(index)]));
// String#replace resets lastIndex before a global match, so one instance serves every call.
const digits = new RegExp(`[${numeral}]`, 'g');

export default {
  encode: (str: string) => str.replace(/\d/g, char => array[+char]),
  decode: (str: string) => str.replace(digits, char => map[char])
};
