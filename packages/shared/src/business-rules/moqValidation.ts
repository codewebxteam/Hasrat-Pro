export interface MoqValidationInput {
  quantity: number;
  unitPrice: number;
  moqQuantity: number;
  minOrderAmount?: number;
}

export interface MoqValidationResult {
  valid: boolean;
  reasons: string[];
}

/**
 * Validates both Minimum Order Quantity (MOQ) and Minimum Order Amount
 * independently, as required for B2B wholesale orders.
 */
export function validateMoqAndMinAmount(input: MoqValidationInput): MoqValidationResult {
  const reasons: string[] = [];

  if (input.quantity < input.moqQuantity) {
    reasons.push(`Minimum order quantity is ${input.moqQuantity} units.`);
  }

  const lineAmount = input.quantity * input.unitPrice;
  if (input.minOrderAmount !== undefined && lineAmount < input.minOrderAmount) {
    reasons.push(`Minimum order amount is ₹${input.minOrderAmount.toLocaleString('en-IN')}.`);
  }

  return {
    valid: reasons.length === 0,
    reasons,
  };
}
