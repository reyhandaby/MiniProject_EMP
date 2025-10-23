import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createEvent = async (req, res) => {
  try {
    const { title, description, price, startDate, endDate, availableSeats, category, location, organizerId } = req.body;
    const event = await prisma.event.create({
      data: {
        title, description, price, startDate: new Date(startDate), endDate: new Date(endDate),
        availableSeats, category, location, organizerId,
      },
    });
    res.status(201).json({ message: "Event created", event });
  } catch (err) {
    res.status(500).json({ message: "Failed to create event", error: err.message });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({ include: { organizer: true } });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
};
