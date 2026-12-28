# esverify on lodash-es

Run from the repository root with Node 26.3.0 and [Z3 4.6.0](https://github.com/Z3Prover/z3/releases/tag/z3-4.6.0) on PATH. The macOS x64 binary ran through Rosetta on Apple silicon. A newer Z3 fails the version check.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts esverify@0.26.6
export PATH="$tools/node_modules/.bin:$PATH"
z3 --version
node study/check.mjs
node study/check.mjs --negative
node study/check.mjs --adapted
node study/check.mjs --adapted --negative
node study/check.mjs --explore
node study/check.mjs --adapted --explore --negative
```

The runner extracts one function declaration per temporary script and inserts preconditions and a postcondition. The default checks 11 original bodies. The separate adapted set checks four temporary rewrites. Compare the two modes with the cases in check.mjs. No package code changes.

The negative run demands an explicit incorrect result for each false postcondition. Exploration prints diagnostics and allows failures, including the two rewrites whose negative controls were inconclusive. Set VERBOSE=1 for all solver messages.

Interpret equality over the verifier's values. In particular, eq(NaN, NaN) returns true in lodash while NaN === NaN is false. The modeled proof cannot justify that simplification in JavaScript.
