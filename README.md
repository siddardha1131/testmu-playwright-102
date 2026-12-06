# Playwright 102 Assignment

Automated Playwright tests for the three TestMu AI Selenium Playground scenarios:

1. Simple Form Demo
2. Drag & Drop Sliders
3. Input Form Submit

## Local setup

```bash
npm install
npx playwright install
npm test
```

## TestMu AI cloud setup

Set `LT_USERNAME` and `LT_ACCESS_KEY`, then run:

```bash
CLOUD_TEST=true MATRIX_OS=win MATRIX_BROWSER=Chrome npm test
```

PowerShell:

```powershell
$env:CLOUD_TEST="true"
$env:LT_USERNAME="your-username"
$env:LT_ACCESS_KEY="your-access-key"
$env:MATRIX_OS="win"
$env:MATRIX_BROWSER="Chrome"
npm test
```

## HyperExecute

Configure `LT_USERNAME` and `LT_ACCESS_KEY` as secrets in HyperExecute Secret Management. Add the repository to HyperExecute and run:

```bash
./hyperexecute --config hyperexecute.yaml
```

The YAML matrix runs on Windows and Linux. It enables network logs, video, screenshots, and console logs through `LT:Options`, caches npm and Playwright dependencies, uses pre/post steps, and merges report/test artifacts.
