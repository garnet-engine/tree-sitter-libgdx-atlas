# tree-sitter-libgdx-atlas

A [Tree-sitter](https://tree-sitter.github.io/) grammar for the **libGDX / Spine Texture Atlas** format (`.atlas`, `.pack`), used by libGDX's `TexturePacker` and Esoteric Software's Spine 2D (both 3.x and 4.x).

## Supported Format Features

- Multiple texture **pages** separated by blank lines (LF or CRLF)
- Optional global header key-value entries before the first page
- Page image paths (`page.png`, `pages/hero_2.webp`, paths with spaces or subdirectories)
- Page metadata properties (`size`, `format`, `filter`, `repeat`, `pma`, `scale`, and custom keys)
- **Regions** with arbitrary names (single words, paths with `/`, spaces, digits) and either indented (libGDX / Spine 3.x) or unindented (Spine 4.x) properties
- Region properties (`rotate`, `xy`, `size`, `bounds`, `orig`, `offset`, `offsets`, `split`, `pad`, `index`, and custom keys)
- Typed value atoms:
  - Booleans (`true`, `false`)
  - Signed integers and floats (`-1`, `0`, `144`, `0.5`, `90`)
  - Format enums (`Alpha`, `Intensity`, `LuminanceAlpha`, `RGB565`, `RGBA4444`, `RGB888`, `RGBA8888`)
  - Filter enums (`Nearest`, `Linear`, `MipMap`, `MipMapNearestNearest`, `MipMapLinearNearest`, `MipMapNearestLinear`, `MipMapLinearLinear`)
  - Repeat modes (`none`, `x`, `y`, `xy`)
- Pure `grammar.js` with **no external C scanner** — compiles to a single portable `src/parser.c`

## Queries

`queries/highlights.scm` provides standard Tree-sitter / Zed / Neovim highlight captures:

- `@string.special` — texture page filenames
- `@function` — region names
- `@property` — property keys
- `@type` — pixel formats & texture filters
- `@constant.builtin` — repeat modes
- `@boolean` — `true` / `false`
- `@number` — integers & floats
- `@punctuation.delimiter` — `:` and `,`

## Development

```sh
npx tree-sitter-cli generate
npx tree-sitter-cli test
```

## License

MIT
