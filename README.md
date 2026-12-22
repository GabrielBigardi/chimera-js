# chimera-js

A JavaScript engine written in [Chimera](https://github.com/GabrielBigardi/chimera). It's an
interpreter, with no JIT, built to run the V8 v7 benchmarks and see how a language with reference
counting and checked indexes does at a job usually left to C, C++ and Rust.

It's an experiment, not an engine to put in a product. It runs roughly ES3 plus arrow functions and
rest/spread: no `let`, `const`, `class`, getters, promises, modules, typed arrays, `JSON`, `Map` or
`Set`.

## Results

Seconds for each program, lower is better: the whole process, startup and compilation included,
median of 3 runs on a Ryzen 7 4800H with Windows 11, on 22 December 2026.

| | chimera-js | QuickJS Oxide | Node, no JIT | Node |
|---|---|---|---|---|
| NavierStokes | 1.17 | 1.20 | 1.85 | 0.14 |
| Crypto | 0.77 | 0.78 | 1.24 | 0.10 |
| DeltaBlue | 0.96 | 0.82 | 0.98 | 0.10 |
| Richards | 1.06 | 1.10 | 1.11 | 0.09 |
| Earley-Boyer | 0.71 | 1.04 | 0.76 | 0.17 |
| RayTrace | 1.12 | 1.41 | 0.93 | 0.14 |
| Splay | 2.11 | 2.39 | 1.19 | 0.36 |
| RegExp | 0.91 | 0.75 | 0.35 | 0.17 |
| **Geometric mean** | **1.04** | **1.11** | **0.96** | **0.14** |

- [QuickJS Oxide](https://github.com/pocket-nexus/quickjs-oxide) 0.5.0 is its Windows release. It
  supports far more of JavaScript than this does.
- The programs, and how many times each one runs, are those of Oxide's own benchmark: V8 v7's
  sources unchanged, with a driver that does a fixed amount of work and never reads the clock.
- `suite/results.txt` has the output these numbers come from.

## How it works

A script is parsed to a flat syntax tree. Each function is compiled to register bytecode the first
time it's called, and a loop with one arm per instruction runs that. Numbers are 32-bit integers or
doubles in one 64-bit word, objects have hidden classes with inline caches, strings being built are
joined only when they're read, and a mark-and-sweep collector manages a heap that is one list of
integers.

| File | What it does |
|---|---|
| `src/memory.chi` | Values, the heap, strings, hidden classes and the collector |
| `src/parser.chi` | Source text to syntax tree |
| `src/compiler.chi` | Syntax tree to bytecode |
| `src/interpreter.chi` | The loop that runs bytecode, and calls |
| `src/runtime.chi` | Conversions, operators and property access |
| `src/regexp.chi` | Regular expressions, matched by backtracking |
| `src/builtins.chi` | `Object`, `Array`, `String`, `Math` and the others |

The only `unsafe` code is the two functions in `src/memory.chi` that turn a float into its bits and
back.

## Building it

It needs [Chimera](https://github.com/GabrielBigardi/chimera#installing-chi) 0.5.0 or newer: 0.4.0
loses some writes to lists that the engine relies on. The scripts are for bash, which is Git Bash on
Windows.

```sh
./build.sh
./build/chijs program.js
```

`CHI=path/to/chi ./build.sh` uses another compiler than the `chi` on your `PATH`.

## Checking it

`compare.sh` runs each file with Node and with the engine, and shows any line that differs.

```sh
./compare.sh tests/language.js
```

For the benchmarks, first download their sources. They aren't in this repository because each has a
license of its own.

```sh
python suite/fetch.py     # V8 v7's sources, from a pinned commit, checked by SHA-256
python suite/build.py     # the programs to time, and a quick version of each
python suite/checks.py    # variants that hash everything the benchmarks compute
./compare.sh suite/quick/*.js suite/checks/*.js
```

## Timing it

`suite/bench.py` starts a new process for every sample, one at a time, and checks what it printed.
`{}` stands for the program, and `|` separates arguments.

```sh
python suite/bench.py "node=node|{}" "chijs=build/chijs|{}" --runs 3
```

## License

[MIT](LICENSE). The benchmarks that `suite/fetch.py` downloads have their own licenses.
