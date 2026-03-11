/**
 * api.js — SwiftPay API Utilities
 *
 * LAB TASK: Rename to api.ts, add TypeScript types, no 'any'.
 * Run `node src/api.js` first to see the output, then convert.
 */

// ─── Sample data ─────────────────────────────────────────────────────────────
// Define interfaces for these two shapes before typing the functions.
type TransactionStatus = "pending"| "success" | "failed";

interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
}

interface Transaction {
  id: string;
  amount: number;
  status: TransactionStatus;
  narration: string;
  userId: string
}

const sampleUser: User = {
  id: "U001",
  name: "Adaeze Okonkwo",
  email: "ada@swiftpay.ng",
  balance: 245830,
};

const sampleTransactions: Transaction[] = [
  { id: "TXN-001", amount: 15000, status: "success", narration: "Transfer to Emeka", userId: "U001" },
  { id: "TXN-002", amount: 350000, status: "success", narration: "Salary — Interswitch", userId: "U001" },
  { id: "TXN-003", amount: 5500,  status: "pending", narration: "DSTV Subscription",  userId: "U001" },
  { id: "TXN-004", amount: 2000,  status: "failed",  narration: "Airtime purchase",    userId: "U001" },
];

// ─── 1. wrapResponse ─────────────────────────────────────────────────────────
// Create a generic interface for the return shape, then make this function generic.

interface ApiResponse<T>{
  ok: boolean;
  data: T;
  timestamp: string;

}
function wrapResponse<T>(data: T): ApiResponse<T>{
  return { ok: true, data, timestamp: new Date().toISOString() };
}

// ─── 2. echo ─────────────────────────────────────────────────────────────────
// Make this function generic. The return type must match the input type exactly.
function echo<T>(value: T):T {
  return value;
}

// ─── 3. findById ─────────────────────────────────────────────────────────────
// Add a generic constraint so only objects that have an 'id' field are accepted.
function findById<T extends {id: string}>(items: T[], id: string) {
  return items.find((item) => item.id === id) ?? null;
}

// ─── 4. merge ────────────────────────────────────────────────────────────────
// Use two type parameters. The return type should be the intersection of both.
function merge<T, U>(a:T, b: U): T & U {
  return { ...a, ...b };
}

// ─── 5. applyUpdate ──────────────────────────────────────────────────────────
// The second parameter accepts partial fields only — not the full Transaction.
function applyUpdate(transaction: Transaction, changes: Partial<Transaction>) {
  return { ...transaction, ...changes };
}

// ─── 6. toListItem ───────────────────────────────────────────────────────────
// Derive the return type from Transaction — include only the four returned fields.
type TransactionListItem = Pick<Transaction, "id" | "amount" | "status" | "narration">;
function toListItem(transaction: Transaction): TransactionListItem {
  const { id, amount, status, narration } = transaction;
  return { id, amount, status, narration };
}

// ─── 7. toPublicTransaction ──────────────────────────────────────────────────
// Derive the return type from Transaction by excluding the userId field.
type PublicTransaction = Omit<Transaction, "userId">;
function toPublicTransaction(transaction: Transaction): PublicTransaction {
  const { userId, ...rest } = transaction;
  return rest;
}

// ─── 8. getStatusLabels ──────────────────────────────────────────────────────
// Use your TransactionStatus union as the key type for the return type.
// This function has a bug — the correct return type will expose it.
function getStatusLabels(): Record<TransactionStatus, string> {
  return {
    pending:    "Awaiting Confirmation",
    success:    "Completed",
    failed:     "Payment Failed",
  };
}

// ─── Demo output ─────────────────────────────────────────────────────────────

console.log("=== 1. wrapResponse ===");
console.log(wrapResponse(sampleUser));
console.log(wrapResponse(42));

console.log("\n=== 2. echo ===");
console.log(echo("hello"));
console.log(echo(sampleTransactions[0]));

console.log("\n=== 3. findById ===");
console.log(findById(sampleTransactions, "TXN-002"));
// Bug fix: commneted out this line console.log(findById([1, 2, 3], "TXN-001"));

console.log("\n=== 4. merge ===");
console.log(merge({ name: "Ada" }, { role: "admin", canApprove: true }));

console.log("\n=== 5. applyUpdate ===");
console.log(applyUpdate(sampleTransactions[0], { status: "failed" }));

console.log("\n=== 6. toListItem ===");
console.log(toListItem(sampleTransactions[1]));

console.log("\n=== 7. toPublicTransaction ===");
console.log(toPublicTransaction(sampleTransactions[0]));

console.log("\n=== 8. getStatusLabels ===");
console.log(getStatusLabels());
