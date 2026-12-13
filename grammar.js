/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'libgdx_atlas',

  extras: $ => [
    /[ \t]/,
  ],

  conflicts: $ => [
    [$.page],
    [$.region],
  ],

  rules: {
    source_file: $ => seq(
      optional(choice($._newline, $._blank_line)),
      repeat(seq($.property, choice($._newline, $._blank_line))),
      optional(seq(
        $.page,
        repeat(seq($._blank_line, $.page)),
      )),
      optional(choice($._newline, $._blank_line)),
    ),

    page: $ => seq(
      field('name', $.page_name),
      repeat(seq($._newline, $.property)),
      repeat(seq($._newline, $.region)),
    ),

    region: $ => seq(
      field('name', $.region_name),
      repeat(seq($._newline, $.property)),
    ),

    page_name: $ => choice(
      $._key_word,
      $._header_text,
    ),

    region_name: $ => choice(
      $._key_word,
      $._header_text,
    ),

    property: $ => seq(
      field('key', alias($._key_word, $.key)),
      ':',
      optional(field('value', $.value_list)),
    ),

    value_list: $ => seq(
      $._value,
      repeat(seq(',', $._value)),
    ),

    _value: $ => choice(
      $.boolean,
      $.number,
      $.format,
      $.filter,
      $.repeat_mode,
      $.string,
    ),

    boolean: _ => choice('true', 'false'),

    number: _ => /-?\d+(\.\d+)?/,

    format: _ => choice(
      'Alpha',
      'Intensity',
      'LuminanceAlpha',
      'RGB565',
      'RGBA4444',
      'RGB888',
      'RGBA8888',
    ),

    filter: _ => choice(
      'Nearest',
      'Linear',
      'MipMap',
      'MipMapNearestNearest',
      'MipMapLinearNearest',
      'MipMapNearestLinear',
      'MipMapLinearLinear',
    ),

    repeat_mode: _ => choice(
      'none',
      'x',
      'y',
      'xy',
    ),

    string: _ => /[^,\s\r\n]([^,\r\n]*[^,\s\r\n])?/,

    _key_word: _ => /[A-Za-z_][A-Za-z0-9_-]*/,

    _header_text: _ => /[^\s:]([^\r\n:]*[^\s:])?/,

    _blank_line: _ => token(prec(2, /\r?\n([ \t]*\r?\n)+/)),

    _newline: _ => token(prec(1, /\r?\n/)),
  },
});
