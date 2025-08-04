
import React from "react";
import PaystackPayment from "../components/PaystackPayment";

function Payment() {
  const handleSuccess = async (reference) => {
    console.log("Payment complete! Reference:", reference);

    try {
      const response = await fetch("http://localhost:5000/verify-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reference }),
      });

      const data = await response.json();

      if (data.success) {
        console.log("✅ Payment verified on backend:", data.payment);
        alert("Payment successful and verified!");
      } else {
        console.error("❌ Backend verification failed:", data.message);
        alert("Payment verification failed.");
      }
    } catch (error) {
      console.error("❌ Error verifying payment:", error.message);
      alert("Server error during verification.");
    }
  };

  const handleClose = () => {
    console.log("Payment window closed");
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="bg-gray-100 text-center p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Payment Page</h1>
        <p className="mb-6">Please complete the payment</p>
        <div className="bg-white p-6 rounded-lg shadow">
          <PaystackPayment
            amount={10000} // in KES
            email="satoshikemboi@gmail.com"
            onSuccess={handleSuccess}
            onClose={handleClose}
          />
        </div>
      </div>
    </div>
  );
}

export default Payment;
