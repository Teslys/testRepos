// Odeme baslatma - minimal stub
function startPayment({ amount, currency }) {
  if (amount <= 0) throw new Error("amount pozitif olmali");
  return { id: "pay_" + Date.now(), amount, currency, status: "initiated" };
}

module.exports = { startPayment };
// webhook dogrulama uzerinde calisiliyor (tsk_01KY25354D9NB7BWSM342DJYJJ)
