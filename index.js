const express = require('express');
const { validateTwilioWhatsapp } = require('./middlewares/validateTwilioWhatsapp');
const { sendWhatsappMessage } = require('./controller/whatsapp_send_controller');

const app = express();

app.use(express.json());

app.post('/send', validateTwilioWhatsapp, sendWhatsappMessage);



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});