// Minimal stub for the TTA CustomReporter's flaky analyzer.
// Diffs the current build's per-test statuses against the previous build.

export interface BuildSummary {
    runId: string;
    tests: Record<string, string>;
}

export interface FlakyResult {
    counts: { flaky: number; failing: number; total: number };
    flaky: string[];
    summary?: string;
}

export async function analyzeFlaky(
    prev: BuildSummary,
    curr: BuildSummary,
    _aiEnabled: boolean,
): Promise<FlakyResult> {
    const titles = Object.keys(curr.tests);
    const flaky = titles.filter(
        (title) => prev.tests[title] !== undefined && prev.tests[title] !== curr.tests[title],
    );
    const failing = titles.filter((title) => curr.tests[title] === 'failed' || curr.tests[title] === 'timedOut');

    return {
        counts: { flaky: flaky.length, failing: failing.length, total: titles.length },
        flaky,
    };
}
