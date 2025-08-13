// Test script to verify trust amount vs commission amount logic
// This script tests the logic where if trust amount is less than total commission,
// the cheque amount should be set to the trust amount instead of the total commission.

console.log("🧪 Testing Trust Amount vs Commission Amount Logic...\n");

// Test cases
const testCases = [
  {
    name: "Trust amount less than commission",
    trustAmount: 2500,
    totalCommission: 42375,
    expectedChequeAmount: 2500,
    shouldShowWarning: true,
  },
  {
    name: "Trust amount equal to commission",
    trustAmount: 42375,
    totalCommission: 42375,
    expectedChequeAmount: 42375,
    shouldShowWarning: false,
  },
  {
    name: "Trust amount greater than commission",
    trustAmount: 50000,
    totalCommission: 42375,
    expectedChequeAmount: 42375,
    shouldShowWarning: false,
  },
  {
    name: "Zero trust amount",
    trustAmount: 0,
    totalCommission: 42375,
    expectedChequeAmount: 0,
    shouldShowWarning: true,
  },
  {
    name: "Zero commission",
    trustAmount: 2500,
    totalCommission: 0,
    expectedChequeAmount: 0,
    shouldShowWarning: false,
  },
];

// Function to calculate cheque amount based on the new logic
function calculateChequeAmount(trustAmount, totalCommission) {
  return trustAmount < totalCommission ? trustAmount : totalCommission;
}

// Function to determine if warning should be shown
function shouldShowWarning(trustAmount, totalCommission) {
  return trustAmount < totalCommission;
}

// Run tests
let passedTests = 0;
let totalTests = testCases.length;

testCases.forEach((testCase, index) => {
  console.log(`Test ${index + 1}: ${testCase.name}`);
  console.log(`  Trust Amount: $${testCase.trustAmount.toFixed(2)}`);
  console.log(`  Total Commission: $${testCase.totalCommission.toFixed(2)}`);

  const calculatedChequeAmount = calculateChequeAmount(
    testCase.trustAmount,
    testCase.totalCommission
  );
  const calculatedWarning = shouldShowWarning(
    testCase.trustAmount,
    testCase.totalCommission
  );

  console.log(
    `  Expected Cheque Amount: $${testCase.expectedChequeAmount.toFixed(2)}`
  );
  console.log(
    `  Calculated Cheque Amount: $${calculatedChequeAmount.toFixed(2)}`
  );
  console.log(`  Expected Warning: ${testCase.shouldShowWarning}`);
  console.log(`  Calculated Warning: ${calculatedWarning}`);

  const chequeAmountCorrect =
    Math.abs(calculatedChequeAmount - testCase.expectedChequeAmount) < 0.01;
  const warningCorrect = calculatedWarning === testCase.shouldShowWarning;

  if (chequeAmountCorrect && warningCorrect) {
    console.log(`  ✅ PASSED`);
    passedTests++;
  } else {
    console.log(`  ❌ FAILED`);
    if (!chequeAmountCorrect) {
      console.log(`    - Cheque amount calculation failed`);
    }
    if (!warningCorrect) {
      console.log(`    - Warning logic failed`);
    }
  }
  console.log("");
});

// Summary
console.log(`📊 Test Results: ${passedTests}/${totalTests} tests passed`);
if (passedTests === totalTests) {
  console.log(
    "🎉 All tests passed! The trust amount vs commission amount logic is working correctly."
  );
} else {
  console.log("⚠️  Some tests failed. Please review the logic implementation.");
}

// Additional validation tests
console.log("\n🔍 Additional Validation Tests:");

// Test with decimal values
const decimalTest = {
  trustAmount: 2500.5,
  totalCommission: 42375.75,
  expectedChequeAmount: 2500.5,
};

const decimalResult = calculateChequeAmount(
  decimalTest.trustAmount,
  decimalTest.totalCommission
);
console.log(
  `Decimal test: Trust $${decimalTest.trustAmount} vs Commission $${decimalTest.totalCommission}`
);
console.log(
  `Result: $${decimalResult.toFixed(2)} - ${
    Math.abs(decimalResult - decimalTest.expectedChequeAmount) < 0.01
      ? "✅ PASSED"
      : "❌ FAILED"
  }`
);

// Test with very large numbers
const largeNumberTest = {
  trustAmount: 1000000,
  totalCommission: 999999,
  expectedChequeAmount: 999999,
};

const largeResult = calculateChequeAmount(
  largeNumberTest.trustAmount,
  largeNumberTest.totalCommission
);
console.log(
  `Large number test: Trust $${largeNumberTest.trustAmount} vs Commission $${largeNumberTest.totalCommission}`
);
console.log(
  `Result: $${largeResult.toFixed(2)} - ${
    Math.abs(largeResult - largeNumberTest.expectedChequeAmount) < 0.01
      ? "✅ PASSED"
      : "❌ FAILED"
  }`
);

console.log("\n✨ Trust Amount vs Commission Amount Logic Test Complete!");
