import express from 'express';
import {
  getEvents,
  getEventBySlug,
  createEvent,
  updateEvent,
  updateEventLeaderboard,
  deleteEvent,
} from '../controllers/eventController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/:slug', getEventBySlug);
router.post('/', protect, adminOnly, createEvent);
router.put('/:id', protect, adminOnly, updateEvent);
router.put('/:id/leaderboard', protect, adminOnly, updateEventLeaderboard);
router.delete('/:id', protect, adminOnly, deleteEvent);

export default router;
