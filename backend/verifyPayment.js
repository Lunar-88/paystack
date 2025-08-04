
const axios = require('axios');

const verifyPayment = async (req, res) => {
    const {reference} = req.body;

    if (!reference) {
        return res.status(400).json({error: 'Payment reference is required'});
    }

    try {
        const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          },
        });
    
        const data = response.data.data;
    
        if (data.status === "success") {
          // Simulate saving to DB or performing business logic
          console.log("✅ Payment verified:", data.reference);
          return res.json({
            success: true,
            message: "Payment verified successfully",
            payment: {
              reference: data.reference,
              amount: data.amount / 100, // Convert kobo to KES
              currency: data.currency,
              email: data.customer.email,
              status: data.status,
            },
          });
        } else {
          return res.status(400).json({ success: false, message: "Payment not successful" });
        }
      } catch (error) {
        console.error("❌ Error verifying payment:", error.message);
        return res.status(500).json({ success: false, error: "Verification failed" });
      }
    };
    
    module.exports = verifyPayment;
