# Playwright Test Automation - SwiftTranslator

This project contains automated tests for the SwiftTranslator web application (Singlish to Sinhala translator) using Playwright Test Framework.

## Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

## Installation

### 1. Install Dependencies

Navigate to the project directory and install all required dependencies:

```bash
npm install
```

This will install:
- Playwright Test Framework
- Chromium browser binaries
- All other dependencies listed in `package.json`

### 2. Install Playwright Browsers (if not already installed)

If browsers aren't automatically installed, run:

```bash
npx playwright install
```

To install only Chromium (which is configured for this project):

```bash
npx playwright install chromium
```

## Running Tests

### Run All Tests

To run all tests with HTML reporter:

```bash
npx playwright test
```

Or specifically run the translator tests:

```bash
npx playwright test tests/translator.spec.js
```

### Run Tests with Different Reporters

**HTML Reporter (default):**
```bash
npx playwright test --reporter=html
```

**Line Reporter (shows progress):**
```bash
npx playwright test --reporter=line
```

**List Reporter (detailed output):**
```bash
npx playwright test --reporter=list
```

### Run Specific Tests

**Run a specific test by name:**
```bash
npx playwright test --grep "Pos_Fun_0001"
```

**Run tests matching a pattern:**
```bash
npx playwright test --grep "Pos_Fun"
```

**Run with single worker (sequential execution):**
```bash
npx playwright test --workers=1
```

### Debug Mode

Run tests in debug mode with Playwright Inspector:

```bash
npx playwright test --debug
```

Run a specific test in debug mode:

```bash
npx playwright test --grep "Pos_Fun_0001" --debug
```

## Viewing Test Reports

### HTML Report

After running tests with HTML reporter, view the report:

```bash
npx playwright show-report
```

This will open the HTML report in your default browser at `http://localhost:9323`.

Alternatively, you can manually open:
```
playwright-report/index.html
```

### Test Results

Test results and error contexts are saved in:
- `playwright-report/` - HTML report files
- `test-results/` - Detailed error contexts for failed tests

## Test Structure

The project contains **40 test cases** organized as follows:

### Test Categories

1. **Positive Functional Tests (26 tests):**
   - `Pos_Fun_0001` to `Pos_Fun_0026`
   - Tests valid Singlish inputs and expects correct Sinhala translations

2. **Negative Functional Tests (11 tests):**
   - `Neg_Fun_0001` to `Neg_Fun_0011`
   - Tests invalid inputs (empty, numbers, special characters, English text)
   - Expected to fail or return empty/unchanged output

3. **Positive UI Tests (2 tests):**
   - `Pos_UI_0001` - Tests character limit (4000 characters)
   - `UI_RealTime_Typing_Check` - Tests real-time translation updates

### Test Configuration

- **Browser:** Chromium only (Firefox and Webkit are disabled)
- **Test Timeout:** 60 seconds per test
- **Output Wait Timeout:** 30 seconds with polling intervals [500ms, 1s, 1.5s]
- **Base URL:** https://www.swifttranslator.com/

## Configuration

Test configuration is in `playwright.config.js`:

- **Timeout settings:** Configure timeouts for tests and expect assertions
- **Browser selection:** Currently set to Chromium only
- **Reporter options:** HTML, line, and list reporters configured
- **Retry settings:** Failed tests can be retried
- **Workers:** Parallel execution configured (default: 10 workers)

## Troubleshooting

### Tests Running Multiple Times

If tests run more than expected (e.g., 120 times instead of 40), check:
- `playwright.config.js` - Ensure only Chromium browser is enabled
- Comment out Firefox and Webkit project configurations

### Timeouts

If tests timeout waiting for translation output:
- Increase the timeout in `translator.spec.js` (currently 30 seconds)
- Run tests with single worker: `--workers=1`
- Check network connection speed

### Port Already in Use

If `npx playwright show-report` fails with "address already in use":
- A report server is already running
- Open `http://localhost:9323` in your browser
- Or kill the process using port 9323

### Browser Installation Issues

If browsers fail to launch:
```bash
npx playwright install --force
```

## Project Files

- `tests/translator.spec.js` - Main test file with 40 test cases
- `playwright.config.js` - Playwright configuration
- `package.json` - Project dependencies
- `tests/debug.spec.js` - Debug tests for page structure inspection

## Test Execution Tips

1. **For faster feedback:** Use `--reporter=line --workers=1` for sequential execution
2. **For CI/CD:** Use `--reporter=json` or `--reporter=junit`
3. **For debugging specific tests:** Use `--grep` to filter tests by name
4. **To see browser UI:** Remove `headless: true` from config or use `--headed` flag

## Support

For issues or questions about the tests, refer to:
- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- Project test results in `test-results/` directory
