const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "ARQc_6WxDuEDwOrk_7EpmjnKREuWt8KvqjphILiIdZeUiEuTnZZ0bw0-IuGuhxHzkC947rgxDpuuPY9F",
  client_secret: "EPSMMPdc0Do1j9coqZW-bF_5NqPdkFpDbghqWRpkGKXvsDiT-FPMjOnbAY2LkK14rkjYo_fy70NfGUy7",
});

module.exports = paypal;
