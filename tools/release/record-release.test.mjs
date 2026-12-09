import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';

const commit = 'a'.repeat(40);

function temporaryBin(t) {
  const bin = mkdtempSync(join(tmpdir(), 'record-release-'));
  t.after(() => rmSync(bin, {recursive: true, force: true}));
  return bin;
}

function recordRelease(t, {clr = '21.7.0', projects = 'all', tag = '', taggedCommit = ''} = {}) {
  const bin = mkdtempSync(join(tmpdir(), 'record-release-'));
  t.after(() => rmSync(bin, {recursive: true, force: true}));
  writeFileSync(
    join(bin, 'gh'),
    `#!/usr/bin/env bash
case "$1:$2" in
  api:*/libs/ngx-lift/*) echo '{"version":"21.8.0"}' ;;
  api:*/libs/clr-lift/*) printf '{"version":"%s"}\\n' "$CLR_VERSION" ;;
  api:*/matching-refs/tags/*)
    if [[ -n "$TAGGED_COMMIT" ]]; then
      printf '[{"ref":"refs/tags/%s"}]\\n' "$RELEASE_TAG"
    else
      echo '[]'
    fi
    ;;
  api:*/commits/refs/tags/*) echo "$TAGGED_COMMIT" ;;
  release:view) exit 1 ;;
  release:create) printf '%s\\n' "$@" ;;
  *) exit 2 ;;
esac
`,
    {mode: 0o755},
  );
  writeFileSync(
    join(bin, 'npm'),
    `#!/usr/bin/env bash
case "$2" in
  ngx-lift@latest) echo '21.8.0' ;;
  clr-lift@latest) echo "$CLR_VERSION" ;;
  *) exit 2 ;;
esac
`,
    {mode: 0o755},
  );
  return spawnSync('bash', ['.github/scripts/record-release.sh'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${bin}:${process.env.PATH}`,
      GITHUB_REPOSITORY: 'owner/repo',
      RELEASE_COMMIT: commit,
      RELEASE_PROJECTS: projects,
      RELEASE_TAG: tag,
      TAGGED_COMMIT: taggedCommit,
      CLR_VERSION: clr,
    },
  });
}

test('changing only the Clarity version changes the combined release tag', (t) => {
  const before = recordRelease(t);
  const after = recordRelease(t, {clr: '21.8.0'});
  assert.equal(before.status, 0, before.stderr);
  assert.equal(after.status, 0, after.stderr);
  assert.match(before.stdout, /^v21\.8\.0-clr-lift-21\.7\.0$/m);
  assert.match(after.stdout, /^v21\.8\.0-clr-lift-21\.8\.0$/m);
});

test('records only the package uploaded by an all-project dispatch', (t) => {
  const result = recordRelease(t, {projects: 'clr-lift', clr: '21.8.0'});
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^clr-lift@21\.8\.0$/m);
  assert.doesNotMatch(result.stdout, /ngx-lift/);
});

test('uses an original tag only when it exists at the published commit', (t) => {
  const tag = 'v21.8';
  const original = recordRelease(t, {tag, taggedCommit: commit});
  assert.equal(original.status, 0, original.stderr);
  assert.match(original.stdout, /^v21\.8$/m);
  assert.match(original.stdout, /^--verify-tag$/m);

  const wrongCommit = recordRelease(t, {tag, taggedCommit: 'b'.repeat(40)});
  assert.equal(wrongCommit.status, 1);
  assert.match(wrongCommit.stdout, /points to .* not/);
  assert.doesNotMatch(wrongCommit.stdout, /^create$/m);

  const missing = recordRelease(t, {tag});
  assert.equal(missing.status, 1);
  assert.match(missing.stdout, /Original tag v21\.8 does not exist/);
});

test('a successful no-op Nx publish does not mark an already published version as new', (t) => {
  const bin = temporaryBin(t);
  const output = join(bin, 'output');
  writeFileSync(
    join(bin, 'npm'),
    `#!/usr/bin/env bash
if [[ "$2" == clr-lift && "$CLARITY_IS_NEW" == true ]]; then
  echo '["0.0.0"]'
else
  jq -c '[.version]' "libs/$2/package.json"
fi
`,
    {mode: 0o755},
  );
  writeFileSync(join(bin, 'pnpm'), '#!/usr/bin/env bash\nexit 0\n', {mode: 0o755});

  for (const clarityIsNew of [false, true]) {
    writeFileSync(output, '');
    const result = spawnSync('bash', ['.github/scripts/publish-reviewed.sh'], {
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${bin}:${process.env.PATH}`,
        GITHUB_OUTPUT: output,
        PROJECTS: 'ngx-lift,clr-lift',
        CLARITY_IS_NEW: String(clarityIsNew),
      },
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(
      readFileSync(output, 'utf8').trim().split('\n').at(-1),
      clarityIsNew ? 'projects=clr-lift' : 'projects=',
    );
  }
});
