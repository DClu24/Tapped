import { Response } from 'express';
import { Event } from '../models/Event.js';
import { AuthRequest } from '../middleware/auth.middleware.js';
import { sendError, AppError } from '../utils/errors.js';

/**
 * Get all events with optional filtering for upcoming events
 */
export const getAllEvents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { upcoming } = req.query;
    
    let query = {};
    if (upcoming === 'true') {
      query = { date: { $gte: new Date() } };
    }

    const events = await Event.find(query)
      .populate('details.beers')
      .sort({ date: 1 });

    res.json(events);
  } catch (error) {
    sendError(res, error, 'Failed to fetch events');
  }
};

/**
 * Get single event by ID
 */
export const getEventById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id).populate('details.beers');

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    res.json(event);
  } catch (error) {
    sendError(res, error, 'Failed to fetch event', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Create event (admin only)
 */
export const createEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const eventData = req.body;
    const event = new Event(eventData);
    await event.save();

    res.status(201).json(event);
  } catch (error) {
    sendError(res, error, 'Failed to create event');
  }
};

/**
 * Update event (admin only)
 */
export const updateEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const event = await Event.findByIdAndUpdate(id, updates, { 
      new: true, 
      runValidators: true 
    }).populate('details.beers');

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    res.json(event);
  } catch (error) {
    sendError(res, error, 'Failed to update event', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Delete event (admin only)
 */
export const deleteEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    sendError(res, error, 'Failed to delete event', error instanceof AppError ? error.statusCode : 500);
  }
};
