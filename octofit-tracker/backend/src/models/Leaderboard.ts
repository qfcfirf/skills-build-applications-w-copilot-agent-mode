import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaderboard extends Document {
  userId: mongoose.Types.ObjectId;
  teamId: mongoose.Types.ObjectId;
  totalCaloriesBurned: number;
  totalActivities: number;
  totalDuration: number;
  rank: number;
  createdAt: Date;
  updatedAt: Date;
}

const LeaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    totalCaloriesBurned: { type: Number, default: 0 },
    totalActivities: { type: Number, default: 0 },
    totalDuration: { type: Number, default: 0 },
    rank: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model<ILeaderboard>('Leaderboard', LeaderboardSchema);
