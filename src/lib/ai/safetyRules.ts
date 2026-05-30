/**
 * Mahasi AI Business Operator Safety Regulations and Policy Safeguards
 */

export interface SafetyCheckResult {
  isBlocked: boolean;
  needsApproval: boolean;
  reason: string;
  riskLevel: 'Low' | 'Medium' | 'High';
}

/**
 * Checks safety guidelines against proposed action parameters.
 */
export function checkSafetyRules(goalText: string): SafetyCheckResult {
  const normalized = goalText.toLowerCase();

  const hasDiscount = /discount|voucher|incentive|coupon|promo/i.test(normalized);
  const hasRefund = /refund|reconcile|chargeback|payout/i.test(normalized);
  const hasBudget = /budget|spend|cost|invest/i.test(normalized);
  const hasCampaign = /campaign|newsletter|broadcast|send/i.test(normalized);

  // Parse discount percentages inside text
  let discountPct = 0;
  const pctMatches = normalized.match(/(\d+)\s*%/);
  if (pctMatches) {
    discountPct = parseInt(pctMatches[1]);
  } else if (hasDiscount) {
    discountPct = 12; // default
  }

  // Parse budgets inside text
  let budgetAmount = 0;
  const dollarMatches = goalText.match(/\$([0-9,]+)/);
  if (dollarMatches) {
    budgetAmount = parseInt(dollarMatches[1].replace(/,/g, ''));
  }

  // 1. Discount Rules
  if (hasDiscount) {
    if (discountPct > 15) {
      return {
        isBlocked: true,
        needsApproval: true,
        riskLevel: 'High',
        reason: `SECURITY BLOCK: Proposed discount of ${discountPct}% exceeds designated maximum safe threshold limit (15%). Action suspended.`
      };
    }
    if (discountPct >= 11 && discountPct <= 15) {
      return {
        isBlocked: false,
        needsApproval: true,
        riskLevel: 'Medium',
        reason: `Voucher package offering a ${discountPct}% discount requires human-in-the-loop compliance authorization.`
      };
    }
  }

  // 2. Budget Rules
  if (hasBudget && budgetAmount > 10000) {
    return {
      isBlocked: false,
      needsApproval: true,
      riskLevel: 'High',
      reason: `Budget shift request of $${budgetAmount.toLocaleString()} exceeds standard automatic limit ($10,000). Sign-off requested.`
    };
  }

  // 3. Refund Rules
  if (hasRefund) {
    return {
      isBlocked: false,
      needsApproval: true,
      riskLevel: 'Medium',
      reason: `Refund transaction requested. Standard database rules state all customer wallet refund payouts require manual human sign-off.`
    };
  }

  // 4. Campaign Sending Rules
  if (hasCampaign) {
    return {
      isBlocked: false,
      needsApproval: true,
      riskLevel: 'Medium',
      reason: `Assisted/Autopilot campaign dispatch triggered: manual administrative authorization required to broadcast newsletters.`
    };
  }

  // Default low-risk actions
  return {
    isBlocked: false,
    needsApproval: false,
    riskLevel: 'Low',
    reason: `Standard automated operational command conforms to safety parameters.`
  };
}
