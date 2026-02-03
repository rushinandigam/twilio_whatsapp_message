const twilio = require('twilio');


const sendWhatsappMessage = async (req, res) => {
  const { to, body } = req.body;
  const { accountSid, authToken, senderNumber } = req.twilio;



  try {
    // Create Twilio client
    const client = twilio(accountSid, authToken);

    // Send the message
    const message = await client.messages.create({
      from: senderNumber,
      to: to,
      body: body,
    });

    // Success response
    return res
      .status(200)
      .json({
        success: true,
        data: { sid: message.sid, to: to, body: body },
        message: "Message sent successfully"
      });
  } catch (error) {
    return res.status(500).json({ error: `Failed to send message: ${error.message}` });
  }
};

module.exports = { sendWhatsappMessage };