require('dotenv').config();

const express = require('express');
const cors = require('cors');

const servicesRoutes = require('./routes/services.routes');
const appointmentsRoutes = require('./routes/appointments.routes');
const messagesRoutes = require('./routes/messages.routes');
const testimonialsRoutes = require('./routes/testimonials.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/services', servicesRoutes);
app.use('/appointments', appointmentsRoutes);
app.use('/messages', messagesRoutes);
app.use('/testimonials', testimonialsRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});