export const processPayment = async (req, res) => {
    try {
        // Placeholder for payment processing logic
        res.status(200).json({ success: true, message: "Payment processed successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Payment failed" });
    }
};