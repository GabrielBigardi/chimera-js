"""Downloads the V8 v7 benchmark sources into suite/v8-v7 and checks their SHA-256.

They aren't part of this repository because they aren't its to license: each file has terms of its
own (deltablue.js is under the GPL, for one). These are the same files, from the same commit, that
QuickJS Oxide's benchmark uses."""
import hashlib, urllib.request
from pathlib import Path

SOURCE = "https://raw.githubusercontent.com/ahaoboy/js-engine-benchmark/2034d98fc8c5f8044e186267593f5d5ea5232caf/v8-v7/"
FILES = {
    "base.js": "ac383759c3cbf5f3a499ade526a4e296f7925733d8c3889b6d5840ce6867ff51",
    "crypto.js": "5321d2ada9b61e01d5f281609513467cbaa7c0effb12c577ed08088d812453af",
    "deltablue.js": "74b5a95f4877701073c6efef08e4ae306562747067e292925b69cbd629a511b9",
    "earley-boyer.js": "dbf3aeb6b3d056e8ea35b5f19aa8c8a4fb1053e41d07f096c22483b2c1c6ee01",
    "navier-stokes.js": "ce241465ffeee77b5c4f7119f522aa971fe1fe92c3aed76f7514ea43e07fec84",
    "raytrace.js": "d52183ca324cdb88d9ee3e78326433fe2ca28d6436f0a6c3ec013ab67cb798eb",
    "regexp.js": "5268b0d15931fda4e331de35fc58e5beded9a250b60764e1cc7cfc898ab53602",
    "richards.js": "d86eac4108343a54ba6e10621a77b46f82f554c3b0a46e8fb4032d5cf65a2a11",
    "splay.js": "1f875cec579d03af40d256ceaeb6823f3ef16c883652650ca51d183472a8185d",
}

def main():
    folder = Path(__file__).parent / "v8-v7"
    folder.mkdir(exist_ok=True)
    for name, wanted in FILES.items():
        path = folder / name
        if path.exists() and hashlib.sha256(path.read_bytes()).hexdigest() == wanted:
            print(f"{name}: already here")
            continue
        with urllib.request.urlopen(SOURCE + name, timeout=60) as response:
            data = response.read()
        found = hashlib.sha256(data).hexdigest()
        if found != wanted:
            raise SystemExit(f"{name}: SHA-256 is {found}, not {wanted}; nothing was saved")
        path.write_bytes(data)
        print(f"{name}: downloaded, {len(data)} bytes")

main()
