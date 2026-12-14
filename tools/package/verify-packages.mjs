// Packs built libraries and verifies exports, public types, imports and strict isolated installs.
// Run with pnpm run verify:packages; also included in pnpm run validate.
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync, symlinkSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {gzipSync} from 'node:zlib';
import semver from 'semver';

const root = resolve(import.meta.dirname, '../..');
const rootManifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const consumer = mkdtempSync(join(tmpdir(), 'ngx-lift-consumer-'));
const freshConsumer = mkdtempSync(join(tmpdir(), 'ngx-lift-fresh-consumer-'));

function run(command, args, cwd = consumer, timeout = 60000) {
  const result = spawnSync(command, args, {cwd, encoding: 'utf8', timeout});
  if (result.error || result.status !== 0) {
    const detail = [result.error?.message, result.stderr, result.stdout].filter(Boolean).join('\n');
    throw new Error(`${command} failed: ${detail}`);
  }
  return result.stdout;
}

try {
  // Phase 1: Linked consumer for fast package structure & types validation
  const modules = join(consumer, 'node_modules');
  mkdirSync(modules);
  for (const entry of readdirSync(join(root, 'node_modules'))) {
    if (entry.startsWith('.') || ['ngx-lift', 'clr-lift'].includes(entry)) continue;
    symlinkSync(join(root, 'node_modules', entry), join(modules, entry), 'dir');
  }

  const packFiles = {};
  for (const name of ['ngx-lift', 'clr-lift']) {
    const pack = JSON.parse(
      run('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', consumer], join(root, 'dist/libs', name)),
    )[0];
    packFiles[name] = join(consumer, pack.filename);
    const destination = join(consumer, name);
    mkdirSync(destination);
    run('tar', ['-xzf', packFiles[name], '-C', destination]);
    const packageRoot = join(destination, 'package');
    const manifest = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'));
    assert.equal(manifest.sideEffects, false);
    assert.ok(manifest.exports['.'].types);
    assert.ok(manifest.exports['.'].default);
    symlinkSync(packageRoot, join(modules, name), 'dir');
  }

  writeFileSync(
    join(consumer, 'consumer.ts'),
    `
import {addCalendarDays, computedAsync, isURL, QueryClient, IdleDetectionService, IdleDetectionState, provideQueryClient, QueryTimeoutError, QueryResourceDisabledError, QueryResourceDisposedError, queryResource, queryResources, QueryResourceItem, fetchQueryObservable, observeQueryObservable, mutateResource, MutateResourceCallOptions, ByteConverterPipe, controlValue, resolveValidators, toSignalForm, isEmpty, isNotEmpty, provideK8sRetryBackoffConfig} from 'ngx-lift';
import type {UploadError} from 'ngx-lift';
const reportedFailure: UploadError = {code: 'upload.error.status', phase: 'status', serverStatus: 'error'};
const lookupFailure: UploadError = {code: 'unavailable', phase: 'status'};
const reportedStatus = (error: UploadError): 'error' | undefined => error.serverStatus;
void [reportedStatus(reportedFailure), reportedStatus(lookupFailure)];
import {of, type Observable} from 'rxjs';
import {SpinnerComponent, TooltipDirective, ClrLiftI18nService, QueryDevtoolsComponent, provideClrLiftI18n, ClrLiftI18nOptions} from 'clr-lift';
import {provideQueryDevtools} from 'clr-lift/devtools';
void provideQueryDevtools();
const i18nOptions: ClrLiftI18nOptions = {locale: 'fr'};
void provideClrLiftI18n(i18nOptions);
const devtools: typeof QueryDevtoolsComponent = QueryDevtoolsComponent;
void devtools;
import {FormControl, FormGroup, Validators, type ValidatorFn} from '@angular/forms';
const resolvedValidators: ValidatorFn | ValidatorFn[] | null = resolveValidators([Validators.required]);
void [resolvedValidators, resolveValidators(null)];
const calendarDate: Date = addCalendarDays(new Date(), 1);
// @ts-expect-error Calendar helpers require Dates rather than ambiguous date strings.
addCalendarDays('2026-01-15', 1);
void calendarDate;
const valid: boolean = isURL('https://example.technology');
function computedTypes() {
  const value: number = computedAsync(() => of(42), {initialValue: 0, onError: () => 0})();
  const optional: number | undefined = computedAsync<number | undefined>(() => of(42), {initialValue: 0, onError: () => undefined})();
  // @ts-expect-error Legacy error-as-data behavior is no longer supported.
  computedAsync<number>(() => of(42), {throwOnError: false});
  // @ts-expect-error A numeric signal cannot use an undefined fallback.
  computedAsync<number>(() => of(42), {initialValue: 0, onError: () => undefined});
  void [value, optional];
}
void computedTypes;

const client = new QueryClient();
const definition = {key: ['package-users'], loader: () => of([{id: 1}])};
const users: Promise<{id: number}[]> = client.fetchQuery(definition);
const refetched: Promise<{id: number}[]> | undefined = client.refetchQuery<{id: number}[]>(definition.key);
void refetched;
const users$: Observable<{id: number}[]> = fetchQueryObservable(client, definition);
const snapshots$ = observeQueryObservable(client, definition);
const providers = provideQueryClient({queryDefaults: {
  retry: {maxAttempts: 3, shouldRetry: () => false, delayMs: 100}, deadlineMs: 5000, refetchOnReconnect: true,
}});
const timeoutError = new QueryTimeoutError(20);
void [users, users$, snapshots$, queryResources, providers, timeoutError, new QueryResourceDisabledError(), new QueryResourceDisposedError()];
function mutationCallbacks() {
  const mutation = mutateResource((args: {id: number}) => of(args));
  const options: MutateResourceCallOptions<{id: number}, {id: number}> = {
    onSuccess: (result, args) => { void [result, args]; },
    onError: (error, args) => { void [error, args]; },
  };
  void mutation.mutate({id: 1}, options);
  // @ts-expect-error onSettled is deliberately not offered; use the returned Promise's finally().
  void mutation.mutate({id: 1}, {onSettled: () => undefined});
  void mutation.mutate({id: 1}).finally(() => undefined);
}
void mutationCallbacks;
function collection() {
  const rows = queryResources(() => [1, 2], id => ({key: ['items', id], loader: () => of({id})}));
  const values: readonly QueryResourceItem<{id: number}>[] = rows();
  const selectedId: number = rows()[0].item();
  const failures: number = rows()[0].failureCount();
  void [selectedId, failures];
  rows.destroy();
  return values;
}
void collection;
function singleQuery() {
  const query = queryResource(() => ({key: ['package-user', 1], loader: () => of({id: 1})}));
  const id: number | undefined = query.value()?.id;
  const refresh: Promise<{id: number} | undefined> = query.execute();
  void [id, refresh, query.isInitialLoading(), query.isRefreshError()];
}
void singleQuery;
function signalForm() {
  const group = new FormGroup({
    name: new FormControl('Ada', {nonNullable: true}),
    confirmation: new FormControl('', {nonNullable: true}),
  });
  const form = toSignalForm(group, {omit: ['confirmation']});
  const name: string = form.fields.name.value();
  const submitted: Partial<{name: string; confirmation: string}> = form.submitValue();
  form.controls.name.setValue('Grace');
  // @ts-expect-error The installed public proxy keeps the original control value type.
  form.controls.name.setValue(42);
  void [name, submitted, form.rawValue(), form.valid(), form.hasControl('name')];
}
void signalForm;
const spinner: typeof SpinnerComponent = SpinnerComponent;
const tooltip: typeof TooltipDirective = TooltipDirective;
function format(pipe: ByteConverterPipe) {return pipe.transform(1024, 'zh-CN');}
function form() {return controlValue<string>(new FormControl('', {nonNullable: true}));}
function translations(service: ClrLiftI18nService) {return service.locale();}
function emptiness(items: string[] | undefined) {
  if (isNotEmpty(items)) {
    // @ts-expect-error An emptiness predicate cannot safely narrow nullability in both branches.
    const defined: string[] = items;
    void defined;
  } else {
    // @ts-expect-error A defined empty collection can enter this branch.
    const absent: undefined = items;
    void absent;
  }
  if (items != null && isNotEmpty(items)) { const defined: string[] = items; void defined; }
}
function emptyArrays(items: number[]) {
  if (!isNotEmpty(items)) { const array: number[] = items; items.length; void array; }
  if (isEmpty(items)) { items.length; }
}
const retryProviders = provideK8sRetryBackoffConfig({maxAttempts: 3, jitter: 'none'});
void [valid, client, spinner, tooltip, format, form, translations, emptiness, emptyArrays, retryProviders];
`,
  );
  run(process.execPath, [
    resolve('node_modules/typescript/bin/tsc'),
    '--noEmit',
    '--strict',
    '--skipLibCheck',
    'false',
    '--moduleResolution',
    'bundler',
    '--module',
    'esnext',
    '--target',
    'es2022',
    '--types',
    'node',
    'consumer.ts',
  ]);
  writeFileSync(
    join(consumer, 'consumer.mjs'),
    `import '@angular/compiler'; import assert from 'node:assert/strict'; import {addCalendarDays, isURL, range, serializeQueryKey} from 'ngx-lift'; import {JSDOM} from 'jsdom'; const dom = new JSDOM('<html><body></body></html>'); for (const key of ['document', 'window', 'HTMLElement', 'Element', 'Node', 'CustomEvent', 'customElements']) globalThis[key] = dom.window[key]; const {SpinnerComponent} = await import('clr-lift'); const calendarBase = new Date('2026-01-15T12:00:00'); const calendarNext = addCalendarDays(calendarBase, 1); assert.equal(calendarNext.getTime(), new Date('2026-01-16T12:00:00').getTime()); assert.equal(calendarBase.getTime(), new Date('2026-01-15T12:00:00').getTime()); assert.notEqual(calendarNext, calendarBase); assert.equal(isURL('https://example.technology'), true); assert.deepEqual(range(3), [0,1,2]); assert.equal(serializeQueryKey(['a',{b:1}]), serializeQueryKey(['a',{b:1}])); assert.equal(typeof SpinnerComponent, 'function'); dom.window.close();`,
  );
  run(process.execPath, ['consumer.mjs']);

  // Exercise the published minimum peer as well as the two candidate tarballs.
  const clrManifest = JSON.parse(readFileSync(join(modules, 'clr-lift/package.json'), 'utf8'));
  const peerRange = clrManifest.peerDependencies['ngx-lift'];
  const minimumPeer = semver.minVersion(peerRange)?.version;
  assert.ok(minimumPeer, `Cannot determine the minimum ngx-lift peer for ${peerRange}`);

  // Phase 2: Fresh isolated consumer without host node_modules symlinking.
  // Use the official registry explicitly: the workspace .npmrc may point at a mirror, and a
  // "fresh" consumer must not inherit a registry or peer-resolution override from the host.
  writeFileSync(
    join(freshConsumer, '.npmrc'),
    'registry=https://registry.npmjs.org/\nstrict-peer-dependencies=true\nauto-install-peers=false\n',
  );
  writeFileSync(
    join(freshConsumer, 'package.json'),
    JSON.stringify(
      {
        name: 'fresh-isolated-consumer',
        private: true,
        type: 'module',
        dependencies: {
          'ngx-lift': `file:${packFiles['ngx-lift']}`,
          'clr-lift': `file:${packFiles['clr-lift']}`,
          '@angular/core': '~21.2.0',
          '@angular/common': '~21.2.0',
          '@angular/platform-browser': '~21.2.0',
          '@angular/forms': '~21.2.0',
          '@angular/compiler': '~21.2.0',
          '@angular/animations': '~21.2.0',
          '@angular/router': '~21.2.0',
          '@angular/cdk': '~21.2.0',
          '@clr/angular': '^18.4.0',
          '@clr/ui': '^18.4.0',
          rxjs: '^7.8.0',
          jsdom: rootManifest.devDependencies.jsdom,
          'zone.js': '~0.16.0',
        },
        devDependencies: {
          '@angular/compiler-cli': '~21.2.0',
          '@types/node': rootManifest.devDependencies['@types/node'],
          typescript: rootManifest.devDependencies.typescript,
        },
      },
      null,
      2,
    ),
  );

  // The fresh consumer's .npmrc above pins the official registry. It applies to nested workspace packages too,
  // so the minimum-peer install below uses that registry rather than the host mirror.
  const minimumConsumer = join(freshConsumer, 'minimum-peer');
  mkdirSync(minimumConsumer);
  const manifest = JSON.parse(readFileSync(join(freshConsumer, 'package.json'), 'utf8'));
  writeFileSync(
    join(minimumConsumer, 'package.json'),
    JSON.stringify({
      name: 'minimum-peer-consumer',
      private: true,
      type: 'module',
      dependencies: {...manifest.dependencies, 'ngx-lift': minimumPeer},
    }),
  );
  writeFileSync(
    join(freshConsumer, 'pnpm-workspace.yaml'),
    'packages: [minimum-peer]\nstrictPeerDependencies: true\nautoInstallPeers: false\nresolvePeersFromWorkspaceRoot: false\n',
  );
  run('pnpm', ['install', '--prefer-offline', '--no-frozen-lockfile'], freshConsumer, 180000);
  for (const name of [
    'key-value-hosts.ts',
    'key-value-browser.mjs',
    'breadcrumb-hosts.ts',
    'breadcrumb-browser.mjs',
    'object-path-consumer-harness.ts',
    'predicate-narrowing-consumer.ts',
    'datagrid-selection-hosts.ts',
    'datagrid-selection-browser.mjs',
    'date-time-picker-host.ts',
  ]) {
    writeFileSync(join(freshConsumer, name), readFileSync(join(root, 'tools/package/fixtures', name), 'utf8'));
  }
  writeFileSync(
    join(freshConsumer, 'key-value-tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'ES2022',
        moduleResolution: 'bundler',
        strict: true,
        skipLibCheck: false,
        experimentalDecorators: true,
        outDir: './key-value-compiled',
        lib: ['ES2022', 'DOM'],
        types: [],
      },
      angularCompilerOptions: {strictTemplates: true},
      files: [
        'key-value-hosts.ts',
        'breadcrumb-hosts.ts',
        'object-path-consumer-harness.ts',
        'predicate-narrowing-consumer.ts',
        'datagrid-selection-hosts.ts',
        'date-time-picker-host.ts',
      ],
    }),
  );
  run('pnpm', ['exec', 'ngc', '-p', 'key-value-tsconfig.json'], freshConsumer);
  // CVA bindings cannot infer mode/value types from projection. Still reject the removed shell API
  // and preserve the native iterator's typed row context in a strict installed consumer.
  const removedInputs = [
    'items',
    'itemKey',
    'selectionMode',
    'label',
    'gridTemplate',
    'columns',
    'interactionDisabled',
    'validationControl',
  ];
  writeFileSync(
    join(freshConsumer, 'datagrid-negative.ts'),
    `
import {Component} from '@angular/core';
import {ClarityModule} from '@clr/angular';
import {DatagridSelectionComponent} from 'clr-lift';
@Component({imports:[ClarityModule, DatagridSelectionComponent], template: \`
<cll-datagrid-selection ${removedInputs.map((name) => `[${name}]="null"`).join(' ')}>
 <label>Organizations</label><clr-datagrid clrDgSelectionType="multi" [clrDgItemsIdentityFn]="key">
 <clr-dg-column>Name</clr-dg-column><clr-dg-row *clrDgItems="let item of items" [clrDgItem]="item"><clr-dg-cell>{{item.missingProperty}}</clr-dg-cell></clr-dg-row>
 </clr-datagrid>
</cll-datagrid-selection>\`})
class Negative {items=[{id:'org-1',name:'North'}]; key=(item:{id:string})=>item.id;}
`,
  );
  writeFileSync(
    join(freshConsumer, 'datagrid-negative-tsconfig.json'),
    JSON.stringify({
      extends: './key-value-tsconfig.json',
      compilerOptions: {noEmit: true},
      files: ['datagrid-negative.ts'],
    }),
  );
  const negative = spawnSync('pnpm', ['exec', 'ngc', '-p', 'datagrid-negative-tsconfig.json'], {
    cwd: freshConsumer,
    encoding: 'utf8',
    timeout: 60000,
  });
  assert.notEqual(negative.status, 0, 'Removed APIs and invalid native cells must fail strict templates.');
  const diagnostics = negative.stdout + negative.stderr;
  for (const name of [...removedInputs, 'missingProperty'])
    assert.ok(diagnostics.includes(name), `Missing negative template diagnostic: ${name}`);
  process.stdout.write('Packed datagrid selection: nine negative template contracts rejected.\n');
  for (const mode of ['zoneless', 'zone']) {
    process.stdout.write(run(process.execPath, ['key-value-browser.mjs', mode], freshConsumer));
    process.stdout.write(run(process.execPath, ['breadcrumb-browser.mjs', mode], freshConsumer));
    process.stdout.write(run(process.execPath, ['datagrid-selection-browser.mjs', mode], freshConsumer));
  }

  writeFileSync(
    join(freshConsumer, 'query-browser.mjs'),
    readFileSync(join(root, 'tools/package/fixtures/query-browser.mjs'), 'utf8'),
  );
  for (const mode of ['zoneless', 'zone']) {
    process.stdout.write(run(process.execPath, ['query-browser.mjs', mode], freshConsumer));
  }

  writeFileSync(
    join(freshConsumer, 'to-signal-form-browser.mjs'),
    readFileSync(join(root, 'tools/package/fixtures/to-signal-form-browser.mjs'), 'utf8'),
  );
  for (const mode of ['zoneless', 'zone']) {
    process.stdout.write(run(process.execPath, ['to-signal-form-browser.mjs', mode], freshConsumer));
  }

  writeFileSync(
    join(freshConsumer, 'query-devtools-browser.mjs'),
    readFileSync(join(root, 'tools/package/fixtures/query-devtools-browser.mjs'), 'utf8'),
  );
  for (const mode of ['zoneless', 'zone']) {
    process.stdout.write(run(process.execPath, ['query-devtools-browser.mjs', mode], freshConsumer));
  }

  writeFileSync(
    join(freshConsumer, 'query-devtools-provider.mjs'),
    readFileSync(join(root, 'tools/package/fixtures/query-devtools-provider.mjs'), 'utf8'),
  );
  for (const mode of ['zoneless', 'zone']) {
    process.stdout.write(run(process.execPath, ['query-devtools-provider.mjs', mode, 'default'], freshConsumer));
    process.stdout.write(
      run(
        process.execPath,
        ['--conditions=development', 'query-devtools-provider.mjs', mode, 'development'],
        freshConsumer,
      ),
    );
  }

  // Resolve the packed export map, without workspace aliases, alongside an ordinary clr-lift consumer.
  const {build} = createRequire(import.meta.resolve('@angular/build/package.json'))('esbuild');
  const minimumRequire = createRequire(join(minimumConsumer, 'package.json'));
  const minimumClrRequire = createRequire(minimumRequire.resolve('clr-lift'));
  assert.equal(minimumClrRequire.resolve('ngx-lift'), minimumRequire.resolve('ngx-lift'));
  assert.notEqual(
    minimumRequire.resolve('ngx-lift'),
    createRequire(join(freshConsumer, 'package.json')).resolve('ngx-lift'),
  );
  const minimumEntry = join(minimumConsumer, 'consumer.ts');
  writeFileSync(minimumEntry, "export * from 'clr-lift'; export * from 'clr-lift/devtools';");
  run(
    'pnpm',
    [
      'exec',
      'tsc',
      '--noEmit',
      '--strict',
      '--target',
      'es2022',
      '--module',
      'esnext',
      '--moduleResolution',
      'bundler',
      '--types',
      'node',
      minimumEntry,
    ],
    freshConsumer,
  );
  await build({
    entryPoints: [minimumEntry],
    absWorkingDir: minimumConsumer,
    conditions: ['development'],
    external: ['@angular/*', '@clr/*', 'rxjs', 'rxjs/*', 'tslib'],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'browser',
  });
  console.log(`Packed clr-lift typechecks and bundles with published ngx-lift@${minimumPeer}.`);
  const {transformAsync} = createRequire(import.meta.resolve('@angular/build/package.json'))('@babel/core');
  const {default: angularLinker} = await import('@angular/compiler-cli/linker/babel');
  const linker = {
    name: 'angular-package-linker',
    setup(build) {
      build.onLoad({filter: /\.mjs$/}, async ({path}) => {
        const result = await transformAsync(readFileSync(path, 'utf8'), {
          filename: path,
          plugins: [[angularLinker, {linkerJitMode: false}]],
          configFile: false,
          babelrc: false,
        });
        return {contents: result.code, loader: 'js'};
      });
    },
  };
  for (const condition of ['production', 'development']) {
    const bundle = await build({
      stdin: {
        contents:
          "import {provideQueryDevtools} from 'clr-lift/devtools'; import {SpinnerComponent} from 'clr-lift'; console.log(SpinnerComponent, provideQueryDevtools());",
        resolveDir: freshConsumer,
      },
      absWorkingDir: freshConsumer,
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'browser',
      minify: true,
      metafile: true,
      conditions: [condition],
      external: ['@angular/*', '@clr/*', 'ngx-lift', 'rxjs', 'rxjs/*'],
      define: {ngDevMode: condition === 'development' ? 'true' : 'false', ngJitMode: 'false'},
      plugins: [linker],
    });
    const inputs = Object.keys(bundle.metafile.inputs);
    const hasRenderer = bundle.outputFiles.some((file) => file.text.includes('cll-query-devtools'));
    assert.equal(hasRenderer, condition === 'development', `${condition} bundle devtools renderer isolation`);
    assert.equal(
      inputs.some((path) => path.endsWith('clr-lift-devtools-development.mjs')),
      condition === 'development',
    );
    process.stdout.write(
      `Packed ${condition} import graph: devtools renderer ${hasRenderer ? 'included' : 'excluded'}.\n`,
    );
  }

  // Use the pinned Angular builder's production transformation. Linking alone
  // leaves unused partial-compiled components in the bundle.
  const {JavaScriptTransformer} = await import('@angular/build/private');
  const optimizer = new JavaScriptTransformer({sourcemap: false, advancedOptimizations: true}, 1);
  const productionOptimizer = {
    name: 'angular-production-optimizer',
    setup(build) {
      build.onLoad({filter: /[\\/]clr-lift[\\/]fesm2022[\\/]clr-lift\.mjs$/}, async ({path}) => ({
        contents: await optimizer.transformFile(path, false, false),
        loader: 'js',
      }));
    },
  };
  const dateTimeBundles = [];
  try {
    for (const withPicker of [false, true]) {
      const picker = withPicker ? ', DateTimePickerComponent' : '';
      const bundle = await build({
        stdin: {
          contents: `import {SpinnerComponent${picker}} from 'clr-lift'; console.log(SpinnerComponent${picker});`,
          resolveDir: freshConsumer,
        },
        absWorkingDir: freshConsumer,
        bundle: true,
        write: false,
        format: 'esm',
        platform: 'browser',
        minify: true,
        metafile: true,
        conditions: ['production'],
        external: ['@angular/*', '@clr/*', 'ngx-lift', 'rxjs', 'rxjs/*'],
        define: {ngDevMode: 'false', ngJitMode: 'false'},
        plugins: [productionOptimizer],
      });
      const inputs = Object.values(bundle.metafile.outputs).flatMap((output) =>
        Object.keys(output.inputs).filter((path) => output.inputs[path].bytesInOutput > 0),
      );
      for (const dependency of ['@js-temporal/polyfill/', '/jsbi/']) {
        assert.equal(
          inputs.some((path) => path.includes(dependency)),
          withPicker,
          `Production bundle: ${dependency}`,
        );
      }
      const output = bundle.outputFiles[0];
      assert.equal(output.text.includes('cll-datetime-picker'), withPicker, 'Production bundle: date-time picker');
      dateTimeBundles.push({raw: output.contents.length, gzip: gzipSync(output.contents).length});
    }
  } finally {
    await optimizer.close();
  }
  const [baseline, withPicker] = dateTimeBundles;
  console.log(
    `Packed date-time picker production bundle delta: ${withPicker.raw - baseline.raw} bytes minified, ${withPicker.gzip - baseline.gzip} bytes gzip.`,
  );

  writeFileSync(
    join(freshConsumer, 'consumer.ts'),
    `
import {addCalendarDays, computedAsync, isURL, QueryClient, IdleDetectionService, IdleDetectionState, provideQueryClient, QueryTimeoutError, queryResource, queryResources, QueryResourceItem, QueryClientDiagnostics, fetchQueryObservable, observeQueryObservable, ByteConverterPipe, controlValue, isNotEmpty, provideK8sRetryBackoffConfig} from 'ngx-lift';
import {of, type Observable} from 'rxjs';
import {SpinnerComponent, TooltipDirective, ClrLiftI18nService, QueryDevtoolsComponent} from 'clr-lift';
const devtools: typeof QueryDevtoolsComponent = QueryDevtoolsComponent;
void devtools;
import {FormControl} from '@angular/forms';
const calendarDate: Date = addCalendarDays(new Date(), 1);
// @ts-expect-error The installed calendar API requires a Date rather than a date string.
addCalendarDays('2026-01-15', 1);
void calendarDate;
const valid: boolean = isURL('https://example.technology');
function computedTypes() {
  const value: number = computedAsync(() => of(42), {initialValue: 0, onError: () => 0})();
  const optional: number | undefined = computedAsync<number | undefined>(() => of(42), {initialValue: 0, onError: () => undefined})();
  // @ts-expect-error Legacy error-as-data behavior is no longer supported.
  computedAsync<number>(() => of(42), {throwOnError: false});
  // @ts-expect-error A numeric signal cannot use an undefined fallback.
  computedAsync<number>(() => of(42), {initialValue: 0, onError: () => undefined});
  void [value, optional];
}
void computedTypes;

const client = new QueryClient();
const definition = {key: ['fresh-users'], loader: () => of([{id: 1}])};
const users: Promise<{id: number}[]> = client.fetchQuery(definition);
const refetched: Promise<{id: number}[]> | undefined = client.refetchQuery<{id: number}[]>(definition.key);
void refetched;
const users$: Observable<{id: number}[]> = fetchQueryObservable(client, definition);
const snapshots$ = observeQueryObservable(client, definition);
const queryProviders = provideQueryClient({queryDefaults: {
  retry: {maxAttempts: 2, shouldRetry: () => false, delayMs: 10}, deadlineMs: 5000, refetchOnFocus: true,
}});
const diagnostics: QueryClientDiagnostics = client.getDiagnostics();
function resources() {
  const query = queryResource(() => definition, {refetchOnReconnect: true});
  const initialError: boolean = query.isInitialError();
  const refreshError: boolean = query.isRefreshError();
  const rows = queryResources(() => [1, 2], id => ({key: ['fresh-items', id], loader: () => of({id})}));
  const row: QueryResourceItem<{id: number}, number> = rows()[0];
  const id: number = row.item();
  const count: number = row.failureCount();
  const retryAt: number | null = row.nextRetryAt();
  for (const entry of diagnostics.entries) {
    const failures: number = entry.failureCount;
    const nextRetry: number | null = entry.nextRetryAt;
    void [failures, nextRetry];
  }
  rows.destroy(); query.destroy();
  return [initialError, refreshError, id, count, retryAt];
}
void [users, users$, snapshots$, queryProviders, diagnostics, resources, new QueryTimeoutError(5)];
function idleState(service: IdleDetectionService) {
  const state$: Observable<IdleDetectionState> = service.observeState();
  return state$;
}
void idleState;
const spinner: typeof SpinnerComponent = SpinnerComponent;
const tooltip: typeof TooltipDirective = TooltipDirective;
function format(pipe: ByteConverterPipe) {return pipe.transform(1024, 'zh-CN');}
function form() {return controlValue<string>(new FormControl('', {nonNullable: true}));}
function translations(service: ClrLiftI18nService) {return service.locale();}
function emptiness(items: string[] | undefined) {
  if (items != null && isNotEmpty(items)) { const defined: string[] = items; void defined; }
}
const retryProviders = provideK8sRetryBackoffConfig({maxAttempts: 3, jitter: 'none'});
void [valid, client, spinner, tooltip, format, form, translations, emptiness, retryProviders];
`,
  );

  run(
    'pnpm',
    [
      'exec',
      'tsc',
      '--noEmit',
      '--strict',
      '--skipLibCheck',
      'false',
      '--moduleResolution',
      'bundler',
      '--module',
      'esnext',
      '--target',
      'es2022',
      '--types',
      'node',
      'consumer.ts',
    ],
    freshConsumer,
  );

  writeFileSync(
    join(freshConsumer, 'consumer.mjs'),
    `import '@angular/compiler';
import assert from 'node:assert/strict';
import {addCalendarDays, isURL, range, serializeQueryKey, QueryClient, QueryTimeoutError, provideQueryClient, queryResources, fetchQueryObservable, observeQueryObservable} from 'ngx-lift';
import {of, throwError, firstValueFrom} from 'rxjs';
import {JSDOM} from 'jsdom';
const dom = new JSDOM('<html><body></body></html>');
for (const key of ['document', 'window', 'HTMLElement', 'Element', 'Node', 'CustomEvent', 'customElements']) globalThis[key] = dom.window[key];
const {SpinnerComponent} = await import('clr-lift');
const calendarBase = new Date('2026-01-15T12:00:00');
const calendarNext = addCalendarDays(calendarBase, 1);
assert.equal(calendarNext.getTime(), new Date('2026-01-16T12:00:00').getTime());
assert.equal(addCalendarDays(calendarBase, -1).getTime(), new Date('2026-01-14T12:00:00').getTime());
assert.equal(calendarBase.getTime(), new Date('2026-01-15T12:00:00').getTime());
const calendarClone = addCalendarDays(calendarBase, 0);
assert.notEqual(calendarClone, calendarBase);
assert.equal(calendarClone.getTime(), calendarBase.getTime());
assert.throws(() => addCalendarDays(calendarBase, 0.5), RangeError);
assert.equal(isURL('https://example.technology'), true);
assert.deepEqual(range(3), [0,1,2]);
assert.equal(serializeQueryKey(['a',{b:1}]), serializeQueryKey(['a',{b:1}]));
assert.equal(typeof SpinnerComponent, 'function');
for (const api of [provideQueryClient, queryResources, observeQueryObservable]) assert.equal(typeof api, 'function');
const client = new QueryClient();
try {
  const definition = {key: ['installed-native'], loader: () => of(42), staleTime: Infinity};
  assert.equal(await firstValueFrom(fetchQueryObservable(client, definition)), 42);
  let attempts = 0;
  assert.equal(await client.fetchQuery({key: ['installed-retry'],
    loader: () => ++attempts === 1 ? throwError(() => new Error('temporary')) : of(43),
    retry: {maxAttempts: 2, shouldRetry: () => true, delayMs: 0},
  }), 43);
  assert.equal(attempts, 2);
  const diagnostics = client.getDiagnostics();
  assert.equal(diagnostics.pendingRequestCount, 0);
  assert.equal(diagnostics.entryCount, 2);
  assert.ok(diagnostics.entries.every(entry => entry.failureCount === 0 && entry.nextRetryAt === null));
  await assert.rejects(client.fetchQuery({key: ['installed-deadline'],
    loader: () => new Promise(() => {}), deadlineMs: 5,
  }), QueryTimeoutError);
} finally {client.destroy(); dom.window.close();}
`,
  );
  run(process.execPath, ['consumer.mjs'], freshConsumer);

  console.log('Tarball consumer: package exports, public types, and fresh peer install passed.');
  console.log(
    'Verified fresh peer installation with strict TypeScript checks; browser DOM supplied for Clarity import.',
  );
} finally {
  rmSync(consumer, {recursive: true, force: true});
  rmSync(freshConsumer, {recursive: true, force: true});
}
