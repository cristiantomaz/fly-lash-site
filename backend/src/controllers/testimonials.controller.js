const prisma = require('../database/prisma');

exports.getAll = async (req, res) => {

    const testimonials = await prisma.testimonial.findMany();

    res.json(testimonials);
};