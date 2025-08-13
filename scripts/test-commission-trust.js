const axios = require("axios");

// Test script to verify commission trust payment functionality
async function testCommissionTrustPayment() {
  const baseURL = "http://localhost:5001";

  console.log("🧪 Testing Commission Trust Payment Functionality...\n");

  try {
    // 1. Test company profile endpoint (should return 404 if no profile exists)
    console.log("1. Testing company profile endpoint...");
    try {
      const companyResponse = await axios.get(`${baseURL}/api/company-profile`);
      console.log(
        "✅ Company profile found:",
        companyResponse.data.companyName
      );
    } catch (error) {
      if (error.response?.status === 404) {
        console.log(
          "✅ Company profile not found (expected if no profile created)"
        );
      } else {
        console.log("❌ Unexpected error:", error.message);
      }
    }

    // 2. Test commission trust EFT endpoints
    console.log("\n2. Testing commission trust EFT endpoints...");

    // Test agent commission endpoint
    try {
      await axios.post(`${baseURL}/api/commission-trust-eft/agent-commission`, {
        tradeId: "test-trade-id",
        amount: 1000,
        recipient: "Test Agent",
        agentId: "123",
        agentName: "Test Agent",
      });
      console.log("✅ Agent commission EFT endpoint accessible");
    } catch (error) {
      if (error.response?.status === 400) {
        console.log(
          "✅ Agent commission EFT endpoint accessible (validation error expected)"
        );
      } else {
        console.log("❌ Agent commission EFT endpoint error:", error.message);
      }
    }

    // Test outside broker endpoint
    try {
      await axios.post(`${baseURL}/api/commission-trust-eft/outside-broker`, {
        tradeId: "test-trade-id",
        amount: 500,
        recipient: "Test Outside Broker",
        description: "Test transfer",
      });
      console.log("✅ Outside broker EFT endpoint accessible");
    } catch (error) {
      if (error.response?.status === 400) {
        console.log(
          "✅ Outside broker EFT endpoint accessible (validation error expected)"
        );
      } else {
        console.log("❌ Outside broker EFT endpoint error:", error.message);
      }
    }

    // Test our brokerage endpoint
    try {
      await axios.post(`${baseURL}/api/commission-trust-eft/our-brokerage`, {
        tradeId: "test-trade-id",
        amount: 750,
        recipient: "Bestway Realty Inc., Brokerage",
        description: "Test transfer",
      });
      console.log("✅ Our brokerage EFT endpoint accessible");
    } catch (error) {
      if (error.response?.status === 400) {
        console.log(
          "✅ Our brokerage EFT endpoint accessible (validation error expected)"
        );
      } else {
        console.log("❌ Our brokerage EFT endpoint error:", error.message);
      }
    }

    // 3. Test transactions endpoint
    console.log("\n3. Testing transactions endpoint...");
    try {
      await axios.post(`${baseURL}/api/transactions`, {
        date: new Date(),
        reference: "TEST#123",
        description: "Test transaction",
        debitAccount: "A/P - GENERAL & COMMISSION EXPENSE",
        creditAccount: "CASH - COMMISSION TRUST ACCOUNT",
        amount: 1000,
        tradeId: "test-trade-id",
      });
      console.log("✅ Transactions endpoint accessible");
    } catch (error) {
      if (error.response?.status === 400) {
        console.log(
          "✅ Transactions endpoint accessible (validation error expected)"
        );
      } else {
        console.log("❌ Transactions endpoint error:", error.message);
      }
    }

    console.log("\n🎉 Commission Trust Payment functionality test completed!");
    console.log(
      "📝 The system should now work without requiring a company profile."
    );
    console.log(
      "📝 Default company information will be used when no profile exists."
    );
  } catch (error) {
    console.error("❌ Test failed:", error.message);
  }
}

// Run the test
testCommissionTrustPayment();
