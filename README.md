# Merge Test Project

A simple **TypeScript + Jest** project that implements and tests a `merge` function to combine multiple arrays and return a sorted result.


## 📁 Project Structure

merge-test-project/
├─ src/
│  └─ merge.ts          # merge function
├─ test/
│  └─ merge.spec.ts     # unit tests
├─ jest.config.js
├─ package.json
├─ tsconfig.json
└─ README.md


## ⚙️ Setup Dependencies

Install all dependencies using **pnpm**: pnpm install

> If you want to run TypeScript files directly: pnpm add -D ts-node

## ▶️ Execute Code

Create a file `run.ts`:

```ts
import { merge } from './src/merge';

const c1 = [9, 7, 5];
const c2 = [1, 3, 8];
const c3 = [2, 4, 6];

console.log(merge(c1, c2, c3));
// Output: [1,2,3,4,5,6,7,8,9]

Run the code: pnpm ts-node run.ts

## 🧪 Run Unit Tests

Run all tests: pnpm test

Clear Jest cache (if needed): pnpm jest --clearCache

## ✅ Expected Output

PASS  test/merge.spec.ts
 merge function
   ✓ should merge 3 sorted arrays correctly
   ✓ should handle empty arrays
   ✓ should handle duplicates
   ✓ should handle single array

## 🛠 Tech Stack

* TypeScript
* Jest (ts-jest)
* pnpm
