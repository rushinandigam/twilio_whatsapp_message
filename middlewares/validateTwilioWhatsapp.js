
const validateTwilioWhatsapp = (req, res, next) => {


  // Validate credentials
  if (!accountSid || !authToken) {
    return res.status(400).json({ error: "Twilio credentials missing in environment" });
  }

  const { to, body } = req.body;

  // Validate request body
  if (!to || !body) {
    return res.status(400).json({ error: "Missing required fields: 'to' and 'body'" });
  }

  if (!senderNumber) {
    return res.status(400).json({ error: "Missing 'from' field or TWILIO_WHATSAPP_FROM env" });
  }

  // Attach to request for use in controller
  req.twilio = { accountSid, authToken, senderNumber };

  next();
};


module.exports = { validateTwilioWhatsapp };