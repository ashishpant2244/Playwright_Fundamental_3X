// Minimal stub for the TTA CustomReporter's self-heal report type.

export interface HealCandidate {
    selector: string;
    strategy: string;
    matchCount: number;
    visible: boolean;
    reasoning: string;
}

export interface HealReport {
    failedSelector: string;
    intent: string;
    verified: HealCandidate[];
    rejected: { selector: string; reason: string }[];
    unavailableReason?: string;
}
