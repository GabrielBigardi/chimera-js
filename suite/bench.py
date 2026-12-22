"""Times engines on the fixed-work programs: whole-process wall time, median of N fresh processes."""
import argparse, math, statistics, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).parent
NAMES = ["navier-stokes", "crypto", "deltablue", "richards", "earley-boyer", "raytrace", "splay", "regexp"]
parser = argparse.ArgumentParser()
parser.add_argument("engines", nargs="+", help="name=command, with {} for the program")
parser.add_argument("--runs", type=int, default=4)
parser.add_argument("--only", nargs="*")
parser.add_argument("--dir", default="programs")
parser.add_argument("--timeout", type=float, default=600)
args = parser.parse_args()
engines = [e.split("=", 1) for e in args.engines]
rows = {}
for name in args.only or NAMES:
    path = ROOT / args.dir / f"{name}.js"
    expected = path.with_suffix(".expected").read_text(encoding="utf-8")
    samples = {e: [] for e, _ in engines}
    for _ in range(args.runs):
        for engine, command in engines:
            began = time.perf_counter()
            try:
                result = subprocess.run([part.replace("{}", str(path)) for part in command.split("|")], capture_output=True, text=True, timeout=args.timeout)
                ok = result.returncode == 0 and result.stdout.replace("\r", "") == expected
                if not ok: print(f"{name} {engine}: FAILED exit {result.returncode}\n{result.stdout[-400:]}{result.stderr[-600:]}", file=sys.stderr)
            except subprocess.TimeoutExpired:
                ok = False; print(f"{name} {engine}: timed out", file=sys.stderr)
            samples[engine].append(time.perf_counter() - began if ok else math.nan)
    rows[name] = {e: statistics.median(s) for e, s in samples.items()}
    print(f"{name:14}" + "".join(f"{e} {rows[name][e]:8.3f} s   " for e, _ in engines), flush=True)
print(f"{'geomean':14}" + "".join(f"{e} {statistics.geometric_mean([r[e] for r in rows.values()]) if all(r[e] == r[e] for r in rows.values()) else math.nan:8.3f} s   " for e, _ in engines))
