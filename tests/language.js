if (typeof print === "undefined") globalThis.print = (...a) => console.log(...a);
function show(name, value) { print(name + ": " + value); }
// Numbers and operators
show("add", 1 + 2); show("float", 0.1 + 0.2); show("overflow", 2147483647 + 1); show("mul", 65536 * 65536);
show("neg zero", 1 / (0 * -1)); show("div", 7 / 2); show("exact div", 8 / 2); show("mod", (-7 % 3) + "," + (7 % -3) + "," + (5.5 % 2));
show("shifts", [1 << 31, -1 >>> 0, -1 >>> 28, -8 >> 1, 1 << 33, 5 >>> 1].join());
show("bits", [5 & 3, 5 | 3, 5 ^ 3, ~5, 4294967295 | 0, 1e10 | 0, -1e10 | 0, 1e20 | 0].join());
show("text numbers", ["3" * "4", "3" + 4, 3 + "4", "10" / 2, +"0x1f", +"", +" 12 ", +"abc", +"1e3"].join());
show("formats", [1e21, 1e-7, 123456789012345680000, 0.000001, 1.5e300, -0, 100, 1 / 3].join());
show("compare", [1 < 2, "a" < "b", "10" < "9", "10" < 9, NaN < 1, NaN >= 1, null == undefined, null == 0, "1" == 1, "1" === 1, true == 1].join());
show("inc", (function () { var i = 5; var a = i++ + ++i; var s = "7"; s++; return a + "," + i + "," + s; })());
show("compound", (function () { var x = 5; x += 3; x -= 1; x *= 6; x /= 2; x %= 8; x <<= 3; x >>= 1; x |= 1; x &= 13; x ^= 2; x >>>= 1; return x; })());
show("typeof", [typeof 1, typeof "a", typeof true, typeof undefined, typeof null, typeof {}, typeof show, typeof missing, typeof /a/].join());
show("logic", [1 && 2, 0 || "x", null || 0, "" && 1, !1, !!"a"].join());
show("order", (function () { var log = []; function f(n) { log.push(n); return n; } var r = f(1) + f(2) * f(3); return r + ":" + log; })());
show("assign order", (function () { var a = 1; var b = a + (a = 5) + a; return b; })());
show("self", (function () { var x = [1]; x = x || [2]; x = [x, x]; return x.length + "," + x[0]; })());
// Control flow
show("loops", (function () { var s = ""; for (var i = 0; i < 5; i++) { if (i == 1) continue; if (i == 4) break; s += i; } do { s += "d"; } while (s.length < 6); while (s.length < 8) s += "w"; return s; })());
show("labels", (function () { var s = ""; outer: for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { if (j == 1) continue outer; if (i == 2) break outer; s += i + "" + j + " "; } block: { s += "in"; if (s) break block; s += "never"; } return s; })());
show("switch", (function () { function f(x) { var r = ""; switch (x) { case 1: r += "one"; case 2: r += "two"; break; default: r += "other"; case "a": r += "a"; } return r; } return [f(1), f(2), f(3), f("a")].join(); })());
show("for in", (function () { var o = { b: 1, a: 2, 3: "x", 1: "y" }; var s = []; for (var k in o) s.push(k + "=" + o[k]); function P() { this.own = 1; } P.prototype.inherited = 2; for (var q in new P()) s.push(q); for (var i in [7, 8]) s.push(i); return s; })());
// Exceptions
show("try", (function () { var s = ""; function f(n) { try { if (n == 0) throw new Error("zero"); if (n == 1) return "ret"; s += "n" + n; } catch (e) { s += "c:" + e.message; return "caught"; } finally { s += "f" + n; } return "end"; } return [f(0), f(1), f(2), s].join(); })());
show("nested", (function () { var s = ""; for (var i = 0; i < 3; i++) { try { try { if (i == 1) continue; if (i == 2) break; s += "a"; } finally { s += "x" + i; } } finally { s += "y" + i; } } return s; })());
show("rethrow", (function () { try { try { null.foo; } finally { var z = 1; } } catch (e) { return (e instanceof TypeError) + "," + z; } })());
show("finally override", (function () { try { return 1; } finally { return 2; } })());
show("reference", (function () { try { missing(); } catch (e) { return e.name + ": " + e.message; } })());
show("deep", (function () { function f(n) { return f(n + 1) + 1; } try { f(0); } catch (e) { return e instanceof RangeError; } })());
show("error text", new Error("x") + "|" + new TypeError("y"));
// Functions, closures and objects
show("closures", (function () { var f = []; for (var i = 0; i < 3; i++) f.push((function (n) { return function () { return n++ * 10; }; })(i)); return [f[0](), f[1](), f[2](), f[1]()].join(); })());
show("shared", (function () { var n = 0; function up() { n += 1; return n; } function get() { return n; } up(); up(); return get() + "," + n; })());
show("deep scope", (function (a) { return (function (b) { return (function (c) { a += c; return a + b + c; })(3) + a; })(2); })(1));
show("arguments", (function () { return arguments.length + ":" + arguments[1] + ":" + Array.prototype.slice.call(arguments, 1).join(); })(1, 2, 3));
show("hoist", (function () { var r = typeof g + typeof v; function g() { return 1; } var v = 1; return r + g(); })());
show("recursion", (function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); })(15));
show("apply", Math.max.apply(null, [1, 5, 3]) + "," + (function (a, b) { return this.x + a + b; }).call({ x: 1 }, 2, 3));
show("bind", (function (a, b) { return this.x + a + b; }).bind({ x: 1 }, 2)(3));
show("arrows", ((...rest) => rest.length + rest[1])(1, 2, 3) + "," + (function () { return (() => this.k)(); }).call({ k: "K" }) + "," + ((a, b) => { return a * b; })(6, 7) + "," + Math.max(...[1, 9, 2]));
show("missing args", (function (a, b) { return a + "," + b; })(1));
function Animal(name) { this.name = name; } Animal.prototype.speak = function () { return this.name + " makes " + this.sound(); }; Animal.prototype.sound = function () { return "noise"; };
function Dog(name) { Animal.call(this, name); this.tricks = 0; } Dog.prototype = new Animal(); Dog.prototype.constructor = Dog; Dog.prototype.sound = function () { return "woof"; };
var rex = new Dog("Rex"); show("inherit", rex.speak() + "," + (rex instanceof Animal) + "," + (rex.constructor === Dog) + "," + rex.hasOwnProperty("name") + "," + rex.hasOwnProperty("speak") + "," + ("speak" in rex));
Dog.prototype.sound = function () { return "bark"; }; show("change proto", rex.speak()); rex.sound = function () { return "own"; }; show("shadow", rex.speak()); delete rex.sound; show("unshadow", rex.speak());
show("return object", (function () { function F() { this.a = 1; return { a: 2 }; } function G() { this.a = 1; return 5; } return new F().a + "," + new G().a; })());
show("delete", (function () { var o = { a: 1, b: 2, c: 3 }; delete o.b; var s = []; for (var k in o) s.push(k); o.b = 4; for (var k in o) s.push(k + o[k]); return s + "," + ("z" in o); })());
show("many props", (function () { var o = {}; for (var i = 0; i < 200; i++) o["k" + i] = i; var t = 0; for (var k in o) t += o[k]; return t + "," + o.k150; })());
show("keys", Object.keys({ x: 1, y: 2 }).join() + "," + Object.prototype.toString.call([]) + "," + Object.prototype.toString.call(null) + "," + {});
show("primitive this", "abc".length + "," + "abc"[1] + "," + (5).toString(2) + "," + (255).toString(16) + "," + (3.14159).toFixed(2) + "," + (0.5).toString(2) + "," + (1234.5678).toPrecision(6));
show("valueOf", (function () { var o = { valueOf: function () { return 42; }, toString: function () { return "T"; } }; return (o + 1) + "," + (o * 2) + "," + String(o) + "," + (o > 41) + "," + (o == 42); })());
// Arrays
show("array", (function () { var a = [3, 1, 2]; a.push(5, 4); var p = a.pop(); a.unshift(9); var s = a.shift(); a[7] = "x"; return [a.length, p, s, a.join("-"), a.indexOf(2), a[5]].join(); })());
show("splice", (function () { var a = [1, 2, 3, 4, 5]; var r = a.splice(1, 2, "a", "b", "c"); return a + "|" + r + "|" + a.slice(-2) + "|" + a.concat([1], 2).length; })());
show("sort", [5, 25, 100, 1].sort() + "|" + [5, 25, 100, 1].sort(function (a, b) { return a - b; }) + "|" + [3, 1, 2].reverse());
show("higher", [1, 2, 3].map(function (x) { return x * x; }) + "|" + [1, 2, 3, 4].filter(function (x) { return x % 2; }) + "|" + [1, 2, 3].reduce(function (a, b) { return a + b; }, 10) + "|" + [1, 2].some(function (x) { return x > 1; }) + "|" + [1, 2].every(function (x) { return x > 1; }));
show("length", (function () { var a = [1, 2, 3]; a.length = 1; a[3] = 4; return a.length + ":" + a + ":" + new Array(3).length + ":" + new Array(3, 4) + ":" + [, 1].length + ":" + (0 in [, 1]); })());
show("nested arrays", [[1, [2, 3]], [4]] + "");
show("float index", (function () { var a = [10, 20, 30]; return a[4 / 2] + "," + a["1"] + "," + a[1.5] + "," + a[-1]; })());
// Strings
show("strings", ["hello".charAt(1), "hello".charCodeAt(1), String.fromCharCode(72, 105), "hello".indexOf("l"), "hello".lastIndexOf("l"), "hello".substring(3, 1), "hello".substr(-3, 2), "hello".slice(1, -1), "Hi".toUpperCase(), "Hi".toLowerCase(), " x ".trim() + "|"].join());
show("split", "a,b,,c".split(",").length + "|" + "abc".split("").join("-") + "|" + "a1b22c".split(/\d+/).join() + "|" + "a1b2".split(/(\d)/).join("_") + "|" + "abc".split());
show("build", (function () { var s = ""; for (var i = 0; i < 1000; i++) s += i; var t = "x" + s + "y"; return s.length + "," + s.charAt(500) + "," + t.length + "," + (s + "a" === s + "a") + "," + (s < s + "a"); })());
show("escapes", "\x41\u0042\103\t|\\|\'|" + "é".length + "|" + "😀".length + "|" + "a\
b");
// Regular expressions
show("exec", (function () { var m = /(\w+)@(\w+)(\.\w+)?/.exec("mail bob@site now"); return m[0] + "," + m[1] + "," + m[3] + "," + m.index + "," + m.input.length; })());
show("global", (function () { var r = /o/g, s = "foo boo", c = []; while (r.exec(s)) c.push(r.lastIndex); return c + "|" + s.match(/o/g) + "|" + s.match(/z/) + "|" + s.search(/b/); })());
show("replace", "aXbXc".replace("X", "-") + "|" + "aXbXc".replace(/x/gi, "-") + "|" + "john smith".replace(/(\w+) (\w+)/, "$2, $1 [$&] $$") + "|" + "abc".replace(/b/, function (m, i, s) { return m + i + s; }) + "|" + "aaa".replace(/a*?/g, "-"));
show("regex", [/^a+b?$/.test("aaab"), /^[^a-c]+$/.test("xyz"), /(a|ab)(c|bcd)(d*)/.exec("abcd").join("/"), /(?:x)(?=y)/.test("xy"), /x(?!y)/.test("xy"), /(\w)\1/.exec("hello")[0], /a{2,3}/.exec("aaaa")[0], /a{2,}?/.exec("aaaa")[0], /\bfoo\b/.test("a foo b"), /[\d\-x]+/.exec("ab1-x9")[0], /(z)?(a)/.exec("a")[1], /^b/m.test("a\nb"), /./.test("\n"), /\u0041/.test("A"), /[\]\\]/.test("]")].join());
show("groups reset", /(?:(a)|b)*/.exec("ab")[1] + "," + /((a)|(b))+/.exec("ab").join());
show("backtrack", /^(?:a+)+$/.test("aaaaaaaaaaaaaaaaaaaab") + "," + /(.*)(\d+)/.exec("abc123")[2] + "," + /(.*?)(\d+)/.exec("abc123")[2] + "," + /"(\\.|[^"\\])*"/.exec('say "a\\"b" ok')[0]);
show("regex source", /a\/b/gi.source + "," + String(/a/g));
show("parse", [parseInt("42px"), parseInt("0x1F"), parseInt("101", 2), parseInt("z"), parseFloat("3.5e2x"), parseFloat(".5"), isNaN("a"), isFinite(1 / 0), Number("12"), Number(null), Number(undefined), Number(true)].join());
show("math", [Math.floor(-1.5), Math.ceil(1.2), Math.round(2.5), Math.round(-2.5), Math.abs(-3), Math.pow(2, 10), Math.sqrt(16), Math.min(3, 1, 2), Math.max(), Math.min(1, NaN), Math.floor(1e10 + 0.5)].join());
show("eval", eval("1 + 2 * 3") + "," + new Function("a", "b", "return a + b")(2, 3));
show("defineProperty", (function () { var o = {}; Object.defineProperty(o, "h", { value: 1, enumerable: false }); return o.h + "," + Object.keys(o).length + "," + Object.getOwnPropertyNames(o); })());
show("create", (function () { var p = { hi: 1 }; var o = Object.create(p); return o.hi + "," + o.hasOwnProperty("hi") + "," + (Object.getPrototypeOf(o) === p) + "," + p.isPrototypeOf(o); })());
// Memory: garbage of every kind, with live data checked at the end.
show("garbage", (function () { var keep = []; for (var i = 0; i < 300000; i++) { var o = { i: i, s: "n" + i, a: [i, i + 1], f: function () { return o; } }; if (i % 1000 == 0) keep.push(o); } var t = 0; for (var j = 0; j < keep.length; j++) { t += keep[j].i + keep[j].a[1]; if (keep[j].s != "n" + keep[j].i) return "bad " + j; } return t + "," + keep.length; })());
show("strings kept", (function () { var parts = [], big = ""; for (var i = 0; i < 20000; i++) { big = "row " + i + " " + big.substring(0, 200); if (i % 100 == 0) parts.push(big); } var h = 0; for (var j = 0; j < parts.length; j++) for (var k = 0; k < parts[j].length; k++) h = (h * 31 + parts[j].charCodeAt(k)) | 0; return h; })());
