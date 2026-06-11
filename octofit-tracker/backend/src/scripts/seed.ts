import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.ts'
import Team from '../models/Team.ts'
import Activity from '../models/Activity.ts'
import Leaderboard from '../models/Leaderboard.ts'
import Workout from '../models/Workout.ts'

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);
    console.log('✓ Cleared existing data');

    // Create users
    const users = await User.create([
      { username: 'alice', email: 'alice@octofit.com', password: 'password123', displayName: 'Alice' },
      { username: 'bob', email: 'bob@octofit.com', password: 'password123', displayName: 'Bob' },
      { username: 'charlie', email: 'charlie@octofit.com', password: 'password123', displayName: 'Charlie' },
    ]);
    console.log(`✓ Created ${users.length} users`);

    // Create teams
    const team1 = await Team.create({
      name: 'Octo Squad',
      description: 'The fastest octopi in town',
      createdBy: users[0]._id,
      members: [users[0]._id, users[1]._id],
    });
    const team2 = await Team.create({
      name: 'Dev Runners',
      description: 'Developers who love running',
      createdBy: users[2]._id,
      members: [users[2]._id],
    });
    console.log('✓ Created teams');

    // Create activities
    const activities = await Activity.create([
      { userId: users[0]._id, type: 'Running', duration: 30, caloriesBurned: 300, distance: 5, date: new Date() },
      { userId: users[0]._id, type: 'Cycling', duration: 45, caloriesBurned: 400, distance: 15, date: new Date(Date.now() - 86400000) },
      { userId: users[1]._id, type: 'Running', duration: 25, caloriesBurned: 250, distance: 4, date: new Date() },
      { userId: users[2]._id, type: 'Swimming', duration: 60, caloriesBurned: 500, date: new Date() },
    ]);
    console.log(`✓ Created ${activities.length} activities`);

    // Create leaderboard entries
    await Leaderboard.create([
      { userId: users[0]._id, teamId: team1._id, totalCaloriesBurned: 700, totalActivities: 2, totalDuration: 75, rank: 1 },
      { userId: users[1]._id, teamId: team1._id, totalCaloriesBurned: 250, totalActivities: 1, totalDuration: 25, rank: 2 },
      { userId: users[2]._id, teamId: team2._id, totalCaloriesBurned: 500, totalActivities: 1, totalDuration: 60, rank: 1 },
    ]);
    console.log('✓ Created leaderboard entries');

    // Create workouts
    await Workout.create([
      {
        userId: users[0]._id,
        name: 'Morning Cardio',
        description: 'Quick cardio workout',
        exercises: [
          { name: 'Running', sets: 1, reps: 30 },
          { name: 'Jumping Jacks', sets: 3, reps: 20 },
        ],
        difficulty: 'easy',
      },
      {
        userId: users[1]._id,
        name: 'Strength Training',
        description: 'Full body strength',
        exercises: [
          { name: 'Squats', sets: 3, reps: 10 },
          { name: 'Push-ups', sets: 3, reps: 15 },
          { name: 'Deadlifts', sets: 3, reps: 8 },
        ],
        difficulty: 'hard',
      },
    ]);
    console.log('✓ Created workouts');

    console.log('\n✨ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
