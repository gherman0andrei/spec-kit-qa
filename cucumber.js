module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/fixtures/hooks.ts',
      'src/steps/**/*.ts'
    ],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    worldParameters: {
      appUrl: process.env.BASE_URL || 'http://localhost:3000'
    },
    parallel: parseInt(process.env.PARALLEL || '2'),
    retry: parseInt(process.env.RETRY || '1'),
    timeout: 30000 // 30 seconds timeout for each step
  }
};
