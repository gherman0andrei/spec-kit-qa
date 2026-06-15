import { BeforeAll, Before, After, AfterAll, setWorldConstructor, ITestCaseHookParameter } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import { initializeBrowser, createBrowserContext, createPage, closeBrowser } from './browserContext';
import { Logger } from '../utils/logger';

// Set custom World as the default
setWorldConstructor(CustomWorld);

/**
 * BeforeAll: Initialize browser once before all scenarios
 */
BeforeAll(async function () {
  Logger.info('Initializing browser for test suite');
  await initializeBrowser();
});

/**
 * Before: Create isolated browser context and page for each scenario
 */
Before(async function (this: CustomWorld, { pickle }: ITestCaseHookParameter) {
  Logger.info(`Starting scenario: ${pickle?.name || 'Unknown'}`);

  const browser = await initializeBrowser();
  this.context = await createBrowserContext(browser);
  this.page = await createPage(this.context);

  // Increase timeout for performance glitch scenarios
  if (pickle?.tags?.some(tag => tag.name === '@performance')) {
    this.page.setDefaultTimeout(30000); // 30 seconds for performance tests
    Logger.info('Increased timeout to 30s for performance test');
  }

  Logger.debug('Browser context and page created');
});

/**
 * After: Capture artifacts on failure and cleanup
 */
After(async function (this: CustomWorld, { result, pickle }: ITestCaseHookParameter) {
  const scenarioName = pickle?.name || 'Unknown';

  if (result?.status === 'FAILED') {
    Logger.error(`Scenario failed: ${scenarioName}`);

    // Capture screenshot on failure
    if (this.page && this.config.screenshotOnFailure) {
      const timestamp = new Date().toISOString().replace(/:/g, '-');
      const screenshotPath = `screenshots/failed-${timestamp}.png`;
      await this.page.screenshot({ path: screenshotPath, fullPage: true });
      Logger.info(`Screenshot saved: ${screenshotPath}`);
    }

    // Capture trace on failure
    if (this.context && this.config.traceOnFailure && process.env.ENABLE_TRACE === 'true') {
      try {
        const timestamp = new Date().toISOString().replace(/:/g, '-');
        const tracePath = `test-results/trace-${timestamp}.zip`;
        await this.context.tracing.stop({ path: tracePath });
        Logger.info(`Trace saved: ${tracePath}`);
      } catch (error) {
        Logger.debug('Tracing was not started, skipping trace capture');
      }
    }
  } else {
    Logger.info(`Scenario passed: ${scenarioName}`);
  }

  // Cleanup
  if (this.page) {
    await this.page.close();
  }

  if (this.context) {
    await this.context.close();
  }

  this.clearPageObjects();
});

/**
 * AfterAll: Close browser and cleanup
 */
AfterAll(async function () {
  Logger.info('Test suite completed, closing browser');
  await closeBrowser();

  const logs = Logger.getLogs();
  const errorCount = logs.filter(log => log.level === 'error').length;
  const warnCount = logs.filter(log => log.level === 'warn').length;

  Logger.info(`Test execution summary - Errors: ${errorCount}, Warnings: ${warnCount}`);
});
