# Appium Mobile — TypeScript Reference

[![CI](https://github.com/lucas-porto1/appium-mobile-ts/actions/workflows/mobile-tests.yml/badge.svg?branch=main)](https://github.com/lucas-porto1/appium-mobile-ts/actions/workflows/mobile-tests.yml)

_Part of [Lucas Porto's QA Automation Reference Collection](https://github.com/lucas-porto1): QA-first templates built for readability, reproducibility, and sustainable maintenance._

A reusable Android mobile test automation template built with TypeScript, WebdriverIO, Appium, UiAutomator2, Mocha, and Screen Objects.

The project favors a familiar industry stack and a straightforward structure that QA engineers can extend without carrying unnecessary framework code. It uses the official [Appium ApiDemos](https://github.com/appium/android-apidemos) application as its test target.

## Design principles

- Keep specs focused on behavior and assertions.
- Keep selectors and reusable interactions inside Screen Objects.
- Wait for observable application state instead of using fixed sleeps.
- Read machine- and environment-specific values from `.env`.
- Run sequentially when only one local emulator is available.
- Keep retries and failure evidence visible so flaky behavior is not hidden.

## Stack

- Node.js 24 LTS and TypeScript
- WebdriverIO 9 test runner and assertions
- Appium 3 with the UiAutomator2 driver
- Mocha BDD test syntax
- ESLint, Prettier, and TypeScript static checks
- Allure HTML and JUnit reports, screenshots, page source, Appium logs, and Android logcat evidence
- GitHub Actions with a real Android emulator
- Dependabot scheduled every six months

WebdriverIO is used as the Appium client and runner because it provides first-class Appium support, a widely recognized JavaScript/TypeScript test structure, concise mobile commands, lifecycle hooks, retries, and reporting integrations.

## Project structure

```text
.
├── .github/
│   ├── dependabot.yml
│   └── workflows/mobile-tests.yml
├── apps/                         # Local APKs; ignored by Git
├── config/
│   ├── allure-report.ts          # HTML report lifecycle
│   └── environment.ts            # Environment parsing and validation
├── reports/                      # Generated reports, logs, and failure evidence
├── screens/                      # Selectors and screen interactions
├── scripts/
│   ├── download-demo-app.mjs
│   └── run-mobile-tests-ci.sh
├── support/
│   ├── types/                    # Declarations for untyped tooling
│   ├── failure-artifacts.ts      # Failure screenshots and page source
│   └── prepare-application.ts    # Application startup synchronization
├── tests/
│   └── *.spec.ts                 # Business-readable test scenarios
├── .env.example
├── .prettierignore
├── .prettierrc.json
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── wdio.conf.ts                  # Runner, device, Appium, retry, and report config
```

Each feature normally receives one screen object and one spec. Selectors and interaction details stay in `screens`; expectations and business intent stay in the spec files under `tests`.

## Included scenarios

- Opens and confirms a native Android alert
- Fills a text field and toggles a checkbox
- Drags one native element onto another

These examples cover navigation, accessibility IDs, Android resource IDs, native alerts, form controls, assertions, and touch gestures.

## Prerequisites

- Node.js 24
- Java 17 or newer
- Android Studio or Android SDK command-line tools
- An Android emulator or physical device visible through `adb devices`

The repository expects the standard Android variables to be configured:

- `ANDROID_HOME` pointing to the Android SDK
- `JAVA_HOME` pointing to a compatible JDK
- Android `platform-tools`, `emulator`, and command-line tools available in `PATH`

## Local setup

Install the dependencies and download the verified demo APK:

```bash
npm ci
npm run setup:app
```

Create the local `.env` from the committed example. The file is ignored by Git and can be adjusted for the selected device:

```bash
cp .env.example .env
```

On PowerShell:

```powershell
Copy-Item .env.example .env
```

Create an emulator in Android Studio's Device Manager, or start an existing one. This template was developed with a Pixel 6, Android API 35, x86_64 emulator named `Appium_API_35`:

```powershell
emulator -avd Appium_API_35
```

Confirm that Android can see it:

```bash
adb devices
```

Validate the Appium environment when setting up a new machine:

```bash
npm run appium:doctor
```

The optional doctor warnings for `bundletool`, FFmpeg, and GStreamer only affect features such as app bundles, video recording, or screen streaming. They are not required by these tests.

## Running the project

Run all tests:

```bash
npm test
```

The WebdriverIO Appium Service starts and stops the local Appium server automatically. Only the Android device or emulator needs to be running.

Each run also generates an interactive Allure report under `reports/html`. Open it through a local web server:

```bash
npm run report:open
```

Regenerate it from the existing raw Allure results when needed:

```bash
npm run report:generate
```

Run one spec:

```bash
npm run test:spec -- tests/controls.spec.ts
```

Run linting, formatting validation, and type checking without a device:

```bash
npm run check
```

Format the project:

```bash
npm run format
```

Start Appium manually only when another tool, such as Appium Inspector, needs to connect to it:

```bash
npm run appium:start
```

## Configuration

Runtime values live in `.env` and are read by `config/environment.ts`:

| Variable                      | Purpose                                    | Default example                   |
| ----------------------------- | ------------------------------------------ | --------------------------------- |
| `APPIUM_SERVER_URL`           | Local Appium server address                | `http://127.0.0.1:4723`           |
| `ANDROID_DEVICE_NAME`         | Capability name for the target device      | `Android Emulator`                |
| `ANDROID_UDID`                | Exact device identifier from `adb devices` | `emulator-5554`                   |
| `APP_PATH`                    | APK path relative to the project           | `apps/ApiDemos-debug.apk`         |
| `ANDROID_APP_PACKAGE`         | Android application package                | `io.appium.android.apis`          |
| `ANDROID_APP_ACTIVITY`        | Android launch activity                    | `io.appium.android.apis.ApiDemos` |
| `ELEMENT_TIMEOUT_SECONDS`     | Default element wait                       | `20`                              |
| `NEW_COMMAND_TIMEOUT_SECONDS` | Appium idle session timeout                | `120`                             |

Keep `.env` local. Commit only `.env.example`, never credentials or cloud-device access keys.

## Reports and failure evidence

Every execution prints a readable spec report, writes JUnit XML under `reports/junit`, and generates an interactive Allure HTML report under `reports/html`. WebdriverIO and Appium logs are also stored under `reports`.

When a test fails, the framework also captures:

- A screenshot
- The current page source
- Android logcat in CI

CI retries a failed Mocha test once and emits a GitHub warning when it passes only after retry, making possible flakiness visible without hiding it.

The latest report from the default branch is published at [lucas-porto1.github.io/appium-mobile-ts](https://lucas-porto1.github.io/appium-mobile-ts/), so it can be opened directly without downloading an artifact. GitHub Actions artifacts are ZIP files by design; this workflow retains them only when a run fails, for raw logs, screenshots, page source, and troubleshooting evidence.

## CI

GitHub Actions installs the pinned Node runtime, dependencies, and verified APK; runs linting, formatting validation, and type checking; starts an Android API 35 emulator; and executes the tests. The startup hook brings the configured app to the foreground and clears known Android startup dialogs that can appear on a fresh emulator.

After a push to the default branch, the workflow publishes the Allure HTML report to GitHub Pages and adds its direct URL to the deployment job summary. Pull requests do not overwrite the published report. Enable **Settings > Pages > Build and deployment > GitHub Actions** once when copying this template to a new repository.

Reports can contain test data, screenshots, and technical details. Disable the Pages publishing job or use access-controlled reporting infrastructure before reusing this setup with sensitive client systems.

No repository secret is required for the public ApiDemos application. Real projects should store cloud-device credentials and application secrets in GitHub Actions secrets and map them to environment variables in the workflow.

## Extending the template

For a new feature:

1. Add a screen object with selectors and reusable interactions.
2. Add a spec describing the behavior and assertions.
3. Prefer accessibility IDs, then stable Android resource IDs.
4. Add environment values only when they vary by machine or execution target.
5. Run `npm run check` and the relevant spec before opening a pull request.

Keep `maxInstances: 1` when one emulator is available. Parallel mobile execution requires multiple devices or cloud sessions, with unique capabilities for each worker.

## Test isolation

WebdriverIO creates a session for each spec worker, and the startup hook returns the application to its home screen before each test. This does not erase persistent device or backend data. The included specs contain one independent test each; real projects should add API, database, or application-state cleanup when their scenarios create persistent data.

## Scope

This template intentionally targets Android native automation. iOS support requires macOS, Xcode, the XCUITest driver, an iOS application, and a separate capability profile. Cloud providers can be integrated later without changing the spec and screen-object layers.
