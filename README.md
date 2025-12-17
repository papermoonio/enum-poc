# Enum Boundary POC - Hardhat vs Revive

## 🔬 Hypothesis

When `operation=2` is passed (exceeding `enum Operation {Call=0, DelegateCall=1}` bounds):

### Hardhat (Standard EVM)
- Solidity runtime performs enum bounds checking
- May trigger Panic(0x21) in Solidity 0.8+
- Or execute successfully in Solidity 0.7.x (no automatic bounds check)
- `estimateGas` can handle the scenario

### Revive (WASM)
- Solidity enum is compiled to WASM `br_table` instruction
- `br_table` with out-of-bounds index triggers `InvalidInstruction` trap
- This causes gas exhaustion
- `estimateGas` fails and reports `OutOfGas`
- Error propagation: `InvalidInstruction` (code 31) → `OutOfGas` (code 3)

## 📁 Project Structure

```
enum-poc/
├── contracts/
│   └── EnumTest.sol       # Simple enum test contract
├── test/
│   └── EnumTest.js        # Comprehensive test suite
├── hardhat.config.js      # Hardhat configuration
├── package.json           # Dependencies
└── README.md              # This file
```

## 🚀 Setup

```bash
cd /Users/suvi/Documents/paritytech/papermoon/code/enum-poc
npm install
```

## 🧪 Running Tests

### Test on Hardhat (Standard EVM)

```bash
npm run test:hardhat
```

**Expected Results:**
- ✅ operation=0 (Call): Success
- ✅ operation=1 (DelegateCall): Success
- ❓ operation=2: May succeed (Solidity 0.7.6) or Panic (Solidity 0.8+)

### Test on Revive Local Network

**Prerequisite:** Ensure Revive node is running on `http://127.0.0.1:9944`

```bash
npm run test:local
```

**Expected Results:**
- ✅ operation=0 (Call): Success
- ✅ operation=1 (DelegateCall): Success
- ❌ operation=2: **OutOfGas** error

