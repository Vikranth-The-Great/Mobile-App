const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const sdkRoot =
  process.env.ANDROID_HOME ||
  process.env.ANDROID_SDK_ROOT ||
  path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk');

const emulatorPath = path.join(sdkRoot, 'emulator', 'emulator.exe');
const adbPath = path.join(sdkRoot, 'platform-tools', 'adb.exe');

function exists(filePath) {
  return Boolean(filePath) && fs.existsSync(filePath);
}

function log(line = '') {
  process.stdout.write(`${line}\n`);
}

function fail(message, fixes) {
  log('');
  log(`Android setup error: ${message}`);
  log('');
  fixes.forEach((item) => log(`- ${item}`));
  log('');
  process.exit(1);
}

if (!exists(emulatorPath)) {
  fail('Android emulator was not found.', [
    `Expected path: ${emulatorPath}`,
    'Open Android Studio > SDK Manager and install the Android Emulator package.',
    'Then run this command again.',
  ]);
}

if (!exists(adbPath)) {
  fail('adb was not found because Android SDK Platform-Tools are not installed.', [
    `Expected path: ${adbPath}`,
    'Open Android Studio > SDK Manager > SDK Tools.',
    'Install Android SDK Platform-Tools.',
    'Then run this command again.',
  ]);
}

const avdList = spawnSync(emulatorPath, ['-list-avds'], {
  encoding: 'utf8',
  windowsHide: true,
});

if (avdList.error) {
  fail('The emulator binary exists but could not list Android virtual devices.', [
    `Emulator path: ${emulatorPath}`,
    'Open Android Studio > Device Manager and create a virtual device.',
    'Then run this command again.',
  ]);
}

const avds = (avdList.stdout || '')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

if (avds.length === 0) {
  fail('No Android Virtual Device is configured.', [
    'Open Android Studio > Device Manager.',
    'Create a virtual device using the installed system image.',
    'Start the emulator once, then run `npm run start:android` again.',
  ]);
}

const env = {
  ...process.env,
  ANDROID_HOME: sdkRoot,
  ANDROID_SDK_ROOT: sdkRoot,
  PATH: [
    path.join(sdkRoot, 'platform-tools'),
    path.join(sdkRoot, 'emulator'),
    process.env.PATH || '',
  ].join(path.delimiter),
};

const result = spawnSync('npx', ['expo', 'start', '--android'], {
  env,
  stdio: 'inherit',
  shell: true,
  windowsHide: false,
});

process.exit(result.status || 0);
