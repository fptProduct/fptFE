import { useMembershipStore } from "@/services/membership/stores";

type MembershipSnapshot = ReturnType<typeof useMembershipStore.getState>;

interface PollMembershipOptions {
  delay?: number;
  maxAttempts?: number;
}

const MEMBERSHIP_POLL_DELAY = 500;
const MAX_MEMBERSHIP_POLL_ATTEMPTS = 5;

// Check if the membership state has changed between two snapshots
const hasMembershipStateChanged = (
  a: MembershipSnapshot,
  b: MembershipSnapshot,
) =>
  a.stripePriceId !== b.stripePriceId ||
  a.totalGlowave !== b.totalGlowave ||
  a.pricing !== b.pricing ||
  a.amount !== b.amount ||
  a.paymentType !== b.paymentType ||
  a.tier !== b.tier;

export async function pollMembershipChanges(
  initial: MembershipSnapshot,
  fetcher?: () => Promise<void>,
  {
    delay = MEMBERSHIP_POLL_DELAY,
    maxAttempts = MAX_MEMBERSHIP_POLL_ATTEMPTS,
  }: PollMembershipOptions = {},
): Promise<void> {
  if (typeof window === "undefined" || !fetcher) return;

  // Loop up to maxAttempts
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await fetcher();
    } catch (e) {
      console.error("Failed to refresh membership", e);
    }

    const current = useMembershipStore.getState();
    if (hasMembershipStateChanged(initial, current)) return;

    await new Promise((r) => setTimeout(r, delay));
  }

  console.warn("[pollMembershipChanges] No change after max attempts");
}
