const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Enum Boundary POC - Minimal Test", function () {
  let enumTest;

  before(async function () {
    const EnumTest = await ethers.getContractFactory("EnumTest");
    enumTest = await EnumTest.deploy();
    await enumTest.waitForDeployment();
  });

  describe("Valid enum values", function () {
    it("should handle operation=0 (Call)", async function () {
      const result = await enumTest.testEnum.staticCall(0);
      expect(result).to.equal("CALL");
    });

    it("should handle operation=1 (DelegateCall)", async function () {
      const result = await enumTest.testEnum.staticCall(1);
      expect(result).to.equal("DELEGATECALL");
    });
  });

  describe("THE KEY TEST: Invalid enum value (2)", function () {
    it("should expose enum boundary behavior difference", async function () {
      // Let error throw naturally
      // On Hardhat: May succeed or throw Panic(0x21) depending on Solidity version
      // On Revive:  Will throw "OutOfGas" from InvalidInstruction
      await expect(
        enumTest.testEnum.staticCall(2)
      ).to.be.reverted;

      console.log("   ✅ Call reverted as expected");
      console.log("   → Enum bounds checking detected the error\n");
    });
  });

  describe("Comparison: enum vs uint8", function () {
    it("should show testRawValue(2) succeeds", async function () {
      // This should succeed - uint8 has no enum bounds
      const result = await enumTest.testRawValue.staticCall(2);
      expect(result).to.equal("UNKNOWN");

      console.log("   ✅ testRawValue(2) = 'UNKNOWN'");
      console.log("   → uint8 parameter has no enum bounds checking\n");
    });
  });
});
