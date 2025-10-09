import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test';
import { loadEnvironmentConfig } from '../utils/envConfig';
import { Logger } from '../utils/logger';

let browser: Browser | null = null;

/**
 * Initialize browser based on configuration
 */
export async function initializeBrowser(): Promise<Browser> {
  const config = loadEnvironmentConfig();
  const browserType = config.browser.defaultBrowser;

  Logger.info(`Initializing ${browserType} browser`, { headless: config.browser.headless });

  const launchOptions = {
    headless: config.browser.headless,
    slowMo: config.browser.slowMo,
  };

  switch (browserType) {
    case 'firefox':
      browser = await firefox.launch(launchOptions);
      break;
    case 'webkit':
      browser = await webkit.launch(launchOptions);
      break;
    case 'chromium':
    default:
      browser = await chromium.launch(launchOptions);
  }

  return browser;
}

/**
 * Create new browser context (isolated session)
 */
export async function createBrowserContext(browser: Browser): Promise<BrowserContext> {
  const config = loadEnvironmentConfig();

  const context = await browser.newContext({
    viewport: config.browser.viewport,
    recordVideo: process.env.ENABLE_VIDEO === 'true' ? { dir: 'videos/' } : undefined,
  });

  // Enable tracing if configured
  if (process.env.ENABLE_TRACE === 'true') {
    await context.tracing.start({ screenshots: true, snapshots: true });
  }

  return context;
}

/**
 * Create new page in context
 */
export async function createPage(context: BrowserContext): Promise<Page> {
  const page = await context.newPage();

  // Set default timeout from config
  const config = loadEnvironmentConfig();
  page.setDefaultTimeout(config.timeouts.default);
  page.setDefaultNavigationTimeout(config.timeouts.navigation);

  return page;
}

/**
 * Close browser
 */
export async function closeBrowser(): Promise<void> {
  if (browser) {
    await browser.close();
    browser = null;
    Logger.info('Browser closed');
  }
}

/**
 * Get current browser instance
 */
export function getBrowser(): Browser | null {
  return browser;
}

