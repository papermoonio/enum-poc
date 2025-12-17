// SPDX-License-Identifier: MIT
pragma solidity >=0.7.0 <0.9.0;

/**
 * @title EnumTest
 * @notice POC contract to verify enum boundary behavior
 * @dev Tests what happens when enum value exceeds defined range
 */
contract EnumTest {
    enum Operation {
        Call,         // 0
        DelegateCall  // 1
        // Note: value 2 is OUT OF BOUNDS
    }

    event TestExecuted(uint8 operation, string result);

    /**
     * @notice Test function that accepts an enum parameter
     * @param op Operation type (0=Call, 1=DelegateCall)
     * @return result String describing the operation
     */
    function testEnum(Operation op) public returns (string memory result) {
        if (op == Operation.Call) {
            result = "CALL";
        } else if (op == Operation.DelegateCall) {
            result = "DELEGATECALL";
        } else {
            // This branch should never execute if enum bounds checking works
            result = "UNKNOWN";
        }

        emit TestExecuted(uint8(op), result);
        return result;
    }

    /**
     * @notice Helper to test operation value directly (uint8)
     * @dev This bypasses enum type in function signature
     */
    function testRawValue(uint8 value) public pure returns (string memory) {
        if (value == 0) {
            return "CALL";
        } else if (value == 1) {
            return "DELEGATECALL";
        } else {
            return "UNKNOWN";
        }
    }
}
