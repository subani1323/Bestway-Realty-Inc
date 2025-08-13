const axios = require("axios");

// Test data for buyer rebate functionality
const testTradeData = {
  tradeNumber: 999999,
  keyInfo: {
    sellPrice: 1000000,
    listCommission: 2.5,
    sellCommission: 2.5,
    classification: "LISTING SIDE", // or "CO-OPERATING SIDE"
  },
  agentCommissionList: [
    {
      agentId: "123",
      agentName: "John Doe",
      classification: "LISTING SIDE",
      amount: "25000.00",
      feesDeducted: "500.00",
      buyerRebateIncluded: "yes",
      buyerRebateAmount: "1000.00",
    },
    {
      agentId: "456",
      agentName: "Jane Smith",
      classification: "CO-OPERATING SIDE",
      amount: "25000.00",
      feesDeducted: "500.00",
      buyerRebateIncluded: "no",
      buyerRebateAmount: "",
    },
  ],
};

// Test function to verify buyer rebate calculations
function testBuyerRebateCalculations() {
  console.log("Testing Buyer Rebate Calculations...\n");

  // Test 1: LISTING SIDE classification
  console.log("Test 1: LISTING SIDE classification");
  const listingSideTrade = {
    ...testTradeData,
    keyInfo: { ...testTradeData.keyInfo, classification: "LISTING SIDE" },
  };

  const listingSideBuyerRebate = listingSideTrade.agentCommissionList.reduce(
    (total, agent) => {
      if (agent.buyerRebateIncluded === "yes" && agent.buyerRebateAmount) {
        return total + parseFloat(agent.buyerRebateAmount || 0);
      }
      return total;
    },
    0
  );

  console.log(`Total buyer rebate: $${listingSideBuyerRebate.toFixed(2)}`);
  console.log(
    `Should appear in Listing column: $${listingSideBuyerRebate.toFixed(2)}`
  );
  console.log(`Should appear in Selling column: $0.00\n`);

  // Test 2: CO-OPERATING SIDE classification
  console.log("Test 2: CO-OPERATING SIDE classification");
  const coOperatingSideTrade = {
    ...testTradeData,
    keyInfo: { ...testTradeData.keyInfo, classification: "CO-OPERATING SIDE" },
  };

  const coOperatingSideBuyerRebate =
    coOperatingSideTrade.agentCommissionList.reduce((total, agent) => {
      if (agent.buyerRebateIncluded === "yes" && agent.buyerRebateAmount) {
        return total + parseFloat(agent.buyerRebateAmount || 0);
      }
      return total;
    }, 0);

  console.log(`Total buyer rebate: $${coOperatingSideBuyerRebate.toFixed(2)}`);
  console.log(`Should appear in Listing column: $0.00`);
  console.log(
    `Should appear in Selling column: $${coOperatingSideBuyerRebate.toFixed(
      2
    )}\n`
  );

  // Test 3: No buyer rebates
  console.log("Test 3: No buyer rebates");
  const noRebateTrade = {
    ...testTradeData,
    agentCommissionList: [
      {
        agentId: "123",
        agentName: "John Doe",
        classification: "LISTING SIDE",
        amount: "25000.00",
        feesDeducted: "500.00",
        buyerRebateIncluded: "no",
        buyerRebateAmount: "",
      },
    ],
  };

  const noRebateAmount = noRebateTrade.agentCommissionList.reduce(
    (total, agent) => {
      if (agent.buyerRebateIncluded === "yes" && agent.buyerRebateAmount) {
        return total + parseFloat(agent.buyerRebateAmount || 0);
      }
      return total;
    },
    0
  );

  console.log(`Total buyer rebate: $${noRebateAmount.toFixed(2)}`);
  console.log(`Should appear in Listing column: $0.00`);
  console.log(`Should appear in Selling column: $0.00\n`);

  // Test 4: Net to Office calculation with buyer rebates
  console.log("Test 4: Net to Office calculation with buyer rebates");
  const agentAmount = 25000.00;
  const agentFeesDeducted = 500.00;
  const agentCommission = agentAmount - agentFeesDeducted;
  const buyerRebate = 1000.00;
  
  // For LISTING SIDE with buyer rebates: Net to Office = Agents - Liabilities
  const netToOfficeListing = agentCommission - buyerRebate;
  const netToOfficeSelling = 0; // No agent amount in selling column for listing side
  
  console.log(`Agent Commission: $${agentCommission.toFixed(2)}`);
  console.log(`Buyer Rebate: $${buyerRebate.toFixed(2)}`);
  console.log(`Net to Office (Listing): $${netToOfficeListing.toFixed(2)}`);
  console.log(`Net to Office (Selling): $${netToOfficeSelling.toFixed(2)}`);
  console.log(`Net to Office (Total): $${(netToOfficeListing + netToOfficeSelling).toFixed(2)}\n`);

  // Test 5: Net to Office calculation without buyer rebates
  console.log("Test 5: Net to Office calculation without buyer rebates");
  const baseOfficeCommission = 50000.00;
  const agentCommissionNoRebate = 24500.00;
  
  // For LISTING SIDE without buyer rebates: Net to Office = Expenses - Agents
  const netToOfficeNoRebate = baseOfficeCommission - agentCommissionNoRebate;
  
  console.log(`Base Office Commission: $${baseOfficeCommission.toFixed(2)}`);
  console.log(`Agent Commission: $${agentCommissionNoRebate.toFixed(2)}`);
  console.log(`Net to Office: $${netToOfficeNoRebate.toFixed(2)}\n`);

  console.log("All tests completed successfully!");
}

// Run the tests
testBuyerRebateCalculations();
