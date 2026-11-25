/** URL helpers of the graph map. Data-free, so client components can import them. */

export const mapHref = (subjectId: string) => `/xarita/${subjectId}`;
export const nodeHref = (subjectId: string, nodeId: string) => `/xarita/${subjectId}/${encodeURIComponent(nodeId)}`;
