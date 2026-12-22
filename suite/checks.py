"""Builds variants of the benchmarks that print a hash of what they compute, to compare engines'
answers rather than their speed. Run them with ../compare.sh."""
from pathlib import Path
ROOT = Path(__file__).parent
PRELUDE = 'if (typeof print === "undefined") globalThis.print = (...a) => console.log(...a);\n'
HASH = """
var hashed = 0, count = 0;
function note(value) {
  var text = value === null ? "null" : typeof value === "object" ? value.length + "[" + value.join("|") + "]" + value.index : String(value);
  for (var i = 0; i < text.length; i++) hashed = (hashed * 31 + text.charCodeAt(i)) | 0;
  count++;
}
"""
RUN = """
(function () {
  var suites = BenchmarkSuite.suites;
  for (var b = 0; b < suites[0].benchmarks.length; b++) {
    var benchmark = suites[0].benchmarks[b];
    if (BenchmarkSuite.ResetRNG) BenchmarkSuite.ResetRNG();
    benchmark.Setup();
    for (var n = 0; n < RUNS; n++) { benchmark.run(); AFTER }
    LAST
    benchmark.TearDown();
  }
  print(NAME + ": " + count + " values, hash " + hashed);
})();
"""
CHECKS = {
    # Every density after every step, as exact text: one wrong bit anywhere changes the hash.
    "navier-stokes": ("", 10, "", """
      var sum = 0;
      solver.setDisplayFunction(function (field) {
        sum = 0;
        for (var i = 0; i < 128; i++) { sum += Math.floor(1000 * field.getDensity(i, i)); for (var j = 0; j < 128; j++) note(field.getDensity(i, j)); }
      });
      benchmark.run(); print("after 11 steps, sum " + sum);"""),
    # What every exec, replace, match and split gives.
    "regexp": ("""
      var depth = 0;
      function watch(owner, name) {
        var original = owner[name];
        owner[name] = function () {
          depth++;
          try { var result = original.apply(this, arguments); } finally { depth--; }
          if (depth == 0) note(result);
          return result;
        };
      }
      watch(Object.getPrototypeOf(/a/), "exec"); watch(String.prototype, "replace"); watch(String.prototype, "match"); watch(String.prototype, "split");""", 2, "", ""),
    "crypto": ("", 1, "note(encrypted);", "print(encrypted);"),
    "raytrace": ("""
      var plain = Flog.RayTracer.Engine.prototype.setPixel;
      Flog.RayTracer.Engine.prototype.setPixel = function (x, y, color) { note(color.red); note(color.green); note(color.blue); return plain.call(this, x, y, color); };""", 2, "", ""),
    "splay": ("", 20, "", "var keys = splayTree.exportKeys(); for (var k = 0; k < keys.length; k++) note(keys[k]);"),
}

def main():
    base = (ROOT / "v8-v7" / "base.js").read_text(encoding="utf-8")
    out = ROOT / "checks"
    out.mkdir(exist_ok=True)
    for name, (before, runs, after, last) in CHECKS.items():
        source = (ROOT / "v8-v7" / f"{name}.js").read_text(encoding="utf-8")
        driver = RUN.replace("RUNS", str(runs)).replace("AFTER", after).replace("LAST", last).replace("NAME", f'"{name}"')
        (out / f"{name}.js").write_text(PRELUDE + base + "\n" + source + "\n" + HASH + before + driver, encoding="utf-8", newline="\n")

main()
