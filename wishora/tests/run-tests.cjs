/* ===== tests/run-tests.cjs - run all Wishora feature test flows =====
   Zero dependencies. Usage:
       node tests/run-tests.cjs            # all suites
       node tests/run-tests.cjs auth       # one suite (name substring)
   Exit code 1 if anything fails. */
'use strict';
const path = require('path');
const { loadApp, ROOT } = require('./loader.cjs');

const SUITES = [
  require('./suites/static.test.cjs'),
  require('./suites/engine.test.cjs'),
  require('./suites/flow.test.cjs'),
  require('./suites/auth.test.cjs'),
  require('./suites/cloud.test.cjs')
];

function makeCtx(label) {
  let pass = 0, fail = 0;
  const state = { suite: label };
  function check(name, cond, extra) {
    if (cond) { pass++; console.log('  PASS  ' + name); }
    else { fail++; console.log('  FAIL  ' + name + (extra != null && extra !== '' ? '  -> ' + extra : '')); }
  }
  return {
    check, state,
    get pass() { return pass; },
    get fail() { return fail; }
  };
}

(async () => {
  const only = process.argv[2];
  let totalPass = 0, totalFail = 0;
  console.log('Wishora feature tests  (project: ' + ROOT + ')');
  for (const suite of SUITES) {
    if (only && !suite.name.toLowerCase().includes(only.toLowerCase())) continue;
    console.log('\n=== ' + suite.name + ' ===');
    const ctx = makeCtx(suite.name);
    const app = loadApp(suite.options || {});
    ctx.state.W = app.W;
    ctx.state.app = app;
    for (const w of app.warnings) console.log('  note: ' + w);
    try {
      await suite.run(ctx, app);
    } catch (e) {
      ctx.check('suite threw: ' + e.message, false, e.stack ? e.stack.split('\n')[0] : '');
    }
    totalPass += ctx.pass;
    totalFail += ctx.fail;
  }
  console.log('\n' + (totalFail ? 'FAILED: ' + totalFail + ' of ' + (totalPass + totalFail) : 'ALL ' + totalPass + ' CHECKS PASSED'));
  process.exit(totalFail ? 1 : 0);
})();