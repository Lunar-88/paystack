
import React from "react";

const PaystackPayment = ({ amount, email }) => {
  const payWithPaystack = () => {
    const handler = window.PaystackPop.setup({
      key: "pk_test_6a673044106ced15219ddbca903027f05263bc33", // your public key
      email,
      amount: amount * 100, // amount in kobo
      currency: "KES",
      callback: function (response) {
        console.log("Payment successful!", response.reference);
        // You can now verify payment on your backend using response.reference
        alert("Payment successful! Reference: " + response.reference);
      },
      onClose: function () {
        console.log("Payment popup closed");
        alert("Payment window closed.");
      },
    });

    handler.openIframe();
  };

  return (
    <button
      onClick={payWithPaystack}
      className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
    >
      Pay Now
    </button>
  );
};

export default PaystackPayment;
