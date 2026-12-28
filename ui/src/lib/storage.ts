// Reading the storage property itself can throw in an opaque frame.
export function readTab(key: string): string | null {
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
}

export function saveTab(key: string, text: string): void {
    try {
        window.sessionStorage.setItem(key, text);
    } catch {
        // The current document keeps its own state. Nothing resumes on a reload.
    }
}

// Automatic receipt requires a working daily counter. Missing storage
// leaves the manual button available without granting a fresh allowance.
export function countReceipts(key: string): number | null {
    try {
        const value = Number(window.localStorage.getItem(key) ?? "0");
        return Number.isSafeInteger(value) && value >= 0 ? value : null;
    } catch {
        return null;
    }
}

export function countOneMore(key: string, count: number): boolean {
    try {
        window.localStorage.setItem(key, String(count + 1));
        return true;
    } catch {
        return false;
    }
}
