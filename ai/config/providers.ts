// Minimal stub so the TTA CustomReporter can load in this fundamentals repo.
// Returns false so the reporter's AI passes (RCA / flaky summary) are skipped.
export function hasApiKey(): boolean {
    return false;
}
