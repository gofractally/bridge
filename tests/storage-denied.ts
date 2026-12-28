// In a sandbox without origin storage, even looking up the property throws.
import { suite } from "./spec";
import { countOneMore, countReceipts, readTab, saveTab } from "../ui/src/lib/storage";
import { tab } from "./host";
import { leaving, leftFor, SEND } from "../ui/src/lib/routes";
import { keepDraft, keepTake, takeDraft, takeKeptTake, type Draft } from "../ui/src/lib/ask";
const { describe, expect, it } = suite("Tab storage");

describe("storage permissions", () => {
    it("restores a tab value and keeps a working daily counter", () => {
        try {
            saveTab("test-tab", "marker");
            expect(readTab("test-tab")).toBe("marker");
            expect(countReceipts("test-counter")).toBe(0);
            expect(countOneMore("test-counter", 0)).toBe(true);
            expect(countReceipts("test-counter")).toBe(1);
        } finally {
            tab.sessionStorage.removeItem("test-tab");
            tab.localStorage.removeItem("test-counter");
        }
    });
    it("leaves navigation manual and never resumes a draft or transfer", () => {
        const saved = Object.getOwnPropertyDescriptor(tab, "sessionStorage")!;
        Object.defineProperty(tab, "sessionStorage", {
            configurable: true,
            get() { throw new DOMException("Storage denied", "SecurityError"); },
        });
        try {
            const draft: Draft = {
                token: "cfe", id: 7, amount: "10", chain: "bb", provider: "chain-b.example",
                receiver: "bob", days: "3", from: { trustee: "", kind: 0, tag: 0 }, label: "cfe",
            };
            saveTab("bridge:check", "test");
            expect(readTab("bridge:check")).toBeNull();
            leaving(SEND);
            expect(leftFor()).toBeNull();
            keepDraft("alice", draft, 10);
            expect(takeDraft("alice", 11)).toBeNull();
            keepTake("alice", 12, 10);
            expect(takeKeptTake("alice", 11)).toBeNull();
        } finally {
            Object.defineProperty(tab, "sessionStorage", saved);
        }
    });
    it("does not grant automatic receipts without a daily counter", () => {
        const saved = Object.getOwnPropertyDescriptor(tab, "localStorage")!;
        Object.defineProperty(tab, "localStorage", {
            configurable: true,
            get() { throw new DOMException("Storage denied", "SecurityError"); },
        });
        try {
            expect(countReceipts("today")).toBeNull();
            expect(countOneMore("today", 0)).toBe(false);
        } finally {
            Object.defineProperty(tab, "localStorage", saved);
        }
    });
});
