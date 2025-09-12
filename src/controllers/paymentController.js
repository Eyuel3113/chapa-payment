const { v4: uuidv4 } = require("uuid");
const chapa = require("../config/chapa");

exports.initializePayment = async (req, res) => {
  try {
    const { amount, currency, email, first_name, last_name, phone_number } = req.body;
    const tx_ref = "tx-" + uuidv4();

    const response = await chapa.post(
      "/transaction/initialize",
      {
        amount: amount.toString(),
        currency: currency || "ETB",
        email,
        first_name,
        last_name,
        phone_number,
        tx_ref,
        callback_url: `http://localhost:5000/api/payment/verify/${tx_ref}`,
        return_url: `http://localhost:5000/api/payment/thankyou?tx_ref=${tx_ref}`,
        customization: {
          title: "Payment Example",
          description: "Chapa integration in Node.js"
        }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`
        }
      }
    );
    res.json({ 
    message:"Hosted Link",
    status:"success",
      data:{
      checkout_url: response.data.data.checkout_url, 
      tx_ref 
      }
    
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || "Payment init failed" });
  }
};


//verfiy payment
exports.verifyPayment = async (req, res) => {
  try {
    const { tx_ref } = req.params;

    const response = await chapa.get(`/transaction/verify/${tx_ref}`, {
      headers: {
        Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || "Payment verification failed" });
  }
};


//thank you
const axios = require("axios");
exports.thankYou = async (req, res) => {
  const { tx_ref } = req.query;

  try {
    // Verify payment
    const response = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
      {
        headers: { Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}` },
      }
    );

    const paymentData = response.data.data;

    if (paymentData.status === "success") {
      // Call your SMS microservice (port 4000) 
      await axios.post("http://localhost:4000/send-sms", {
        to: paymentData.phone_number,
        message: ` Payment of ${paymentData.amount} ETB paid successfully. Thank you, ${paymentData.first_name}!`
      });
      // Call your email microservice (port 6000)
       await axios.post("http://localhost:6000/send-mail", {
        email: paymentData.email,
        message: ` Payment of ${paymentData.amount} ETB paid successfully. Thank you, ${paymentData.first_name}!`
      });

      return res.send("<h2> Payment Successful – SMS Sent</h2>");
    } else {
      return res.send("<h2> Payment Failed</h2>");
    }
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send("<h2> Error verifying payment</h2>");
  }
};




//failed
exports.failed =async (req,res)=>{
  const tx_ref=req.query;
  try{
    console.log(tx_ref);
   res.send("Payment failed. Try again!");

  }catch(error){
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || "Faild" });

  }
}

