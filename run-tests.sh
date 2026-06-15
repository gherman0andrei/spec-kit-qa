#!/bin/bash

echo "=== Running Product Catalog and Product Sorting Tests ==="
echo ""

# Run the tests with verbose output
npx cucumber-js features/product-catalog.feature features/product-sorting.feature \
  --format progress \
  --format json:reports/test-results.json \
  --publish-quiet

# Check exit code
EXIT_CODE=$?

echo ""
echo "=== Test Execution Complete ==="
echo "Exit Code: $EXIT_CODE"

if [ $EXIT_CODE -eq 0 ]; then
  echo "✓ All tests PASSED"
else
  echo "✗ Some tests FAILED"
fi

# Show summary from JSON report
if [ -f reports/test-results.json ]; then
  echo ""
  echo "=== Test Summary ==="
  node -e "
    const fs = require('fs');
    const report = JSON.parse(fs.readFileSync('reports/test-results.json', 'utf8'));
    let passed = 0, failed = 0, skipped = 0;
    report.forEach(feature => {
      feature.elements?.forEach(scenario => {
        scenario.steps?.forEach(step => {
          if (step.result.status === 'passed') passed++;
          else if (step.result.status === 'failed') failed++;
          else if (step.result.status === 'skipped') skipped++;
        });
      });
    });
    console.log('Passed:', passed);
    console.log('Failed:', failed);
    console.log('Skipped:', skipped);
  "
fi

exit $EXIT_CODE

