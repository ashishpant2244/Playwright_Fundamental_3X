// Minimal stub for the TTA CustomReporter's RCA agent.
// Real implementations call an LLM gateway; here we just satisfy the types.

export interface RcaVerdict {
    severity: string;
    priority: string;
    rootCause: string;
    fixes: string[];
}

export async function analyzeFailure(_input: {
    title: string;
    file: string;
    error: string;
    stack?: string;
}): Promise<RcaVerdict> {
    throw new Error('RCA agent is not configured in this project');
}
