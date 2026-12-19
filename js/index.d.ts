export type Action = "calibrate" | "compare" | "audit" | "rates" | "late";
export declare class DataFoundry { constructor(key?: string); call(action: Action, payload: Record<string,unknown>): Promise<Record<string,unknown> | Uint8Array> }
