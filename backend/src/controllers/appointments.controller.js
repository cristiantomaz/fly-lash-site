const prisma = require('../database/prisma');

exports.create = async (req, res) => {

    const appointment = await prisma.appointment.create({
        data: req.body
    });

    res.status(201).json(appointment);
};

exports.getAll = async (req, res) => {

    const appointments = await prisma.appointment.findMany();

    res.json(appointments);
};