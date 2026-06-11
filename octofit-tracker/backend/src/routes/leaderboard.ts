import express, { Router, Request, Response } from 'express';
import Leaderboard from '../models/Leaderboard.ts'

const router: Router = express.Router();

// Get leaderboard for a team
router.get('/team/:teamId', async (req: Request, res: Response) => {
  try {
    const leaderboard = await Leaderboard.find({ teamId: req.params.teamId })
      .populate('userId')
      .sort({ totalCaloriesBurned: -1 });
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get user rank in team
router.get('/:userId/team/:teamId', async (req: Request, res: Response) => {
  try {
    const entry = await Leaderboard.findOne({ userId: req.params.userId, teamId: req.params.teamId }).populate('userId');
    if (!entry) return res.status(404).json({ error: 'Leaderboard entry not found' });
    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard entry' });
  }
});

// Create or update leaderboard entry
router.post('/', async (req: Request, res: Response) => {
  try {
    const { userId, teamId, totalCaloriesBurned, totalActivities, totalDuration, rank } = req.body;
    let entry = await Leaderboard.findOne({ userId, teamId });
    if (entry) {
      entry = await Leaderboard.findByIdAndUpdate(
        entry._id,
        { totalCaloriesBurned, totalActivities, totalDuration, rank },
        { new: true }
      ).populate('userId');
    } else {
      entry = new Leaderboard({ userId, teamId, totalCaloriesBurned, totalActivities, totalDuration, rank });
      await entry.save();
    }
    res.status(201).json(entry);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create leaderboard entry' });
  }
});

export default router;
