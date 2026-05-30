const prisma = require('../database/prisma');

exports.getAll = async (req, res) => {
    const services = await prisma.service.findMany();

    res.json(services);
};