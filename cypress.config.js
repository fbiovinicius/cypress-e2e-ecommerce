const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://automationexercise.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    video: true,
    screenshotOnRunFailure: true,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    setupNodeEvents(on, config) {
      const fs = require('fs')
      const path = require('path')

      on('after:run', (results) => {
        const reportDir = path.join(__dirname, 'cypress', 'reports')
        if (!fs.existsSync(reportDir)) {
          fs.mkdirSync(reportDir, { recursive: true })
        }
        fs.writeFileSync(
          path.join(reportDir, 'results.json'),
          JSON.stringify({
            totalTests: results.totalTests,
            totalPassed: results.totalPassed,
            totalFailed: results.totalFailed,
            totalSkipped: results.totalSkipped,
            duration: results.totalDuration,
            runs: results.runs.map(run => ({
              spec: run.spec.name,
              tests: run.tests.length,
              passes: run.tests.filter(t => t.state === 'passed').length,
              failures: run.tests.filter(t => t.state === 'failed').length,
            })),
          }, null, 2)
        )
      })

      return config
    },
  },
})
