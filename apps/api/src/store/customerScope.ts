/** Purchase history does not assign a home branch. */
export function customerHomeBranch(customer: { metadata?: string }): number | null {
  try {
    const metadata = JSON.parse(customer.metadata || "{}");
    if (Number.isInteger(metadata?.workspaceBranchId) && metadata.workspaceBranchId > 0) return metadata.workspaceBranchId;
  } catch { /* Legacy metadata may be malformed. */ }
  return null;
}

export function customerIsAvailableAtBranch(customer: { metadata?: string }, branchId: number): boolean {
  const homeBranch = customerHomeBranch(customer);
  return homeBranch === null || homeBranch === branchId;
}
