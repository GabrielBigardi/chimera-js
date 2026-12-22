"""Builds the eight fixed-work V8 v7 programs the way QuickJS Oxide's `bench.py suite build` does:
a print shim, base.js and the unchanged benchmark file, then a driver that calls each benchmark's
Setup, run() a frozen number of times, and TearDown. No program reads a clock."""
import json
from pathlib import Path

ROOT = Path(__file__).parent
PRELUDE = 'if (typeof print === "undefined") globalThis.print = (...a) => console.log(...a);\n'
# scripts/benchmark/oxbench/suite.py in pocket-nexus/quickjs-oxide.
PLANS = {
    "richards": {"Richards": 400},
    "deltablue": {"DeltaBlue": 200},
    "crypto": {"Encrypt": 11, "Decrypt": 11},
    "raytrace": {"RayTrace": 40},
    "earley-boyer": {"Earley": 12, "Boyer": 12},
    "regexp": {"RegExp": 7},
    "splay": {"Splay": 800},
    "navier-stokes": {"NavierStokes": 20},
}
DRIVER = """
(function () {
  var plan = %s;
  var suites = BenchmarkSuite.suites, completed = [];
  for (var s = 0; s < suites.length; s++) {
    for (var b = 0; b < suites[s].benchmarks.length; b++) {
      var benchmark = suites[s].benchmarks[b];
      var runs = plan[benchmark.name];
      if (typeof runs !== "number") throw new Error("unplanned benchmark " + benchmark.name);
      if (BenchmarkSuite.ResetRNG) BenchmarkSuite.ResetRNG();
      benchmark.Setup();
      for (var n = 0; n < runs; n++) benchmark.run();
      benchmark.TearDown();
      completed.push(benchmark.name + "x" + runs);
    }
  }
  if (completed.length !== %d) throw new Error("benchmark count mismatch");
  print("complete:%s:" + completed.join(","));
})();
"""

def main():
    base = (ROOT / "v8-v7" / "base.js").read_text(encoding="utf-8")
    for quick in (False, True):
        out = ROOT / ("quick" if quick else "programs")
        out.mkdir(exist_ok=True)
        for name, plan in PLANS.items():
            # The quick programs run each benchmark once, to check an engine rather than time it.
            runs = {key: 1 for key in plan} if quick else plan
            source = (ROOT / "v8-v7" / f"{name}.js").read_text(encoding="utf-8")
            text = PRELUDE + base + "\n" + source + "\n" + DRIVER % (json.dumps(runs), len(runs), name)
            (out / f"{name}.js").write_text(text, encoding="utf-8", newline="\n")
            (out / f"{name}.expected").write_text(
                f"complete:{name}:" + ",".join(f"{k}x{v}" for k, v in runs.items()) + "\n", encoding="utf-8", newline="\n")

main()
