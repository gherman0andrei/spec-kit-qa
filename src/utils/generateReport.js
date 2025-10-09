const reporter = require('cucumber-html-reporter');
const fs = require('fs');

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber-report.json',
  output: 'reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': process.env.ENV || 'dev',
    'Browser': process.env.BROWSER || 'chromium',
    'Platform': process.platform,
    'Parallel': process.env.PARALLEL || '2',
    'Executed': new Date().toISOString()
  }
};

// Check if JSON report exists
if (fs.existsSync(options.jsonFile)) {
  reporter.generate(options);
  console.log('HTML report generated at:', options.output);
} else {
  console.warn('No test results found. Run tests first with: npm test');
}

