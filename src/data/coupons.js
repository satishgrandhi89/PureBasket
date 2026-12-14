// Demo coupon codes for the checkout page.
// type 'percent' = percentage off, 'flat' = fixed rupees off.
// minOrder = smallest cart total needed, maxDiscount = the most the coupon can save.
export const coupons = [
  { code: 'FRESH10', type: 'percent', value: 10, minOrder: 300, maxDiscount: 100, desc: '10% off on orders of ₹300 or more, save up to ₹100' },
  { code: 'SAVE50', type: 'flat', value: 50, minOrder: 500, maxDiscount: 50, desc: 'Flat ₹50 off on orders of ₹500 or more' },
  { code: 'PURE20', type: 'percent', value: 20, minOrder: 800, maxDiscount: 200, desc: '20% off on orders of ₹800 or more, save up to ₹200' },
]

// Works out how much a coupon saves for a given cart total.
export function applyCoupon(coupon, subtotal) {
  if (subtotal < coupon.minOrder) {
    return { ok: false, amount: 0, message: `Add ₹${coupon.minOrder - subtotal} more to use ${coupon.code}.` }
  }
  let amount = coupon.type === 'percent' ? Math.round((subtotal * coupon.value) / 100) : coupon.value
  amount = Math.min(amount, coupon.maxDiscount, subtotal) // never more than the cap or the cart total
  return { ok: true, amount, message: `${coupon.code} applied. You save ₹${amount}.` }
}
