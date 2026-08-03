/* ==========================================================================
   JAGADAMBA MOBILIES & REPAIRS - AUTOMATED TEST SUITE (TDD)
   Unit & Integration Tests for Quotation Engine & Store Locator
   ========================================================================== */

const assert = require('assert');

// 1. Core Quotation & Categorization Engine
function calculateQuote(userMsg) {
    const lowerMsg = userMsg.toLowerCase();
    let quotePrice = "₹2,500";
    let deviceCategory = "Phone Repair";
    let warranty = "6 Months";

    if (lowerMsg.includes("screen")) {
        quotePrice = "₹2,800";
        deviceCategory = userMsg.length > 25 ? userMsg : "iPhone 13 Screen Replacement";
        warranty = "6 Months";
    } else if (lowerMsg.includes("battery")) {
        quotePrice = "₹1,600";
        deviceCategory = userMsg.length > 25 ? userMsg : "OnePlus 9 Battery Swap";
        warranty = "6 Months";
    } else if (lowerMsg.includes("water") || lowerMsg.includes("motherboard") || lowerMsg.includes("liquid")) {
        quotePrice = "₹3,500";
        deviceCategory = "Motherboard Liquid Repair";
        warranty = "3 Months";
    } else if (lowerMsg.includes("iphone") || lowerMsg.includes("refurbished") || lowerMsg.includes("buy")) {
        quotePrice = "₹28,500";
        deviceCategory = "Certified A+ Refurbished iPhone";
        warranty = "6 Months Store Warranty";
    } else {
        quotePrice = "₹2,200";
        deviceCategory = userMsg.length > 30 ? userMsg.substring(0, 28) + "..." : userMsg;
        warranty = "6 Months";
    }

    return { quotePrice, deviceCategory, warranty };
}

// 2. Store Locator Data Provider
const branchData = {
    jagadamba: {
        title: "Jagadamba Junction Main Branch",
        pincode: "530002",
        phone: "+91 891 275 8899"
    },
    rtc: {
        title: "RTC Complex Express Hub",
        pincode: "530020",
        phone: "+91 891 279 4433"
    },
    daba: {
        title: "Daba Gardens Tech Center",
        pincode: "530020",
        phone: "+91 891 256 1122"
    }
};

// 3. Test Runner
function runTests() {
    console.log("⚡ Starting Jagadamba Mobiles Automated Test Suite...\n");

    let passed = 0;
    let failed = 0;

    function test(description, fn) {
        try {
            fn();
            console.log(`  ✅ PASS: ${description}`);
            passed++;
        } catch (err) {
            console.error(`  ❌ FAIL: ${description}`);
            console.error(`     Error: ${err.message}`);
            failed++;
        }
    }

    // Test Group A: Quotation Engine Logic
    test("Should generate ₹2,800 quote for screen replacement queries", () => {
        const res = calculateQuote("I need an iPhone 13 screen replacement quote");
        assert.strictEqual(res.quotePrice, "₹2,800");
    });

    test("Should generate ₹1,600 quote for battery replacement queries", () => {
        const res = calculateQuote("OnePlus 9 battery upgrade price");
        assert.strictEqual(res.quotePrice, "₹1,600");
    });

    test("Should generate ₹3,500 quote for motherboard water damage", () => {
        const res = calculateQuote("My phone has water damage on motherboard");
        assert.strictEqual(res.quotePrice, "₹3,500");
        assert.strictEqual(res.deviceCategory, "Motherboard Liquid Repair");
    });

    test("Should generate ₹28,500 starting price for refurbished iPhones", () => {
        const res = calculateQuote("Inquire about buying refurbished iPhone 13");
        assert.strictEqual(res.quotePrice, "₹28,500");
        assert.strictEqual(res.deviceCategory, "Certified A+ Refurbished iPhone");
    });

    test("Should fallback gracefully to ₹2,200 for general queries", () => {
        const res = calculateQuote("General speaker noise fix");
        assert.strictEqual(res.quotePrice, "₹2,200");
    });

    // Test Group B: Store Locator Data Integrations
    test("Should return Jagadamba Junction branch details correctly", () => {
        const branch = branchData.jagadamba;
        assert.strictEqual(branch.title, "Jagadamba Junction Main Branch");
        assert.strictEqual(branch.pincode, "530002");
    });

    test("Should return RTC Complex branch details correctly", () => {
        const branch = branchData.rtc;
        assert.strictEqual(branch.title, "RTC Complex Express Hub");
        assert.strictEqual(branch.pincode, "530020");
    });

    test("Should return Daba Gardens branch details correctly", () => {
        const branch = branchData.daba;
        assert.strictEqual(branch.title, "Daba Gardens Tech Center");
    });

    console.log(`\n========================================`);
    console.log(`Results: ${passed} Passed | ${failed} Failed`);
    console.log(`========================================\n`);

    if (failed > 0) {
        process.exit(1);
    }
}

runTests();
