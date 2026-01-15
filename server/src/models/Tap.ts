import mongoose, { Document, Schema } from 'mongoose';

export enum TapStatus {
  ON = 'ON',
  KICKED = 'KICKED',
  COMING_SOON = 'COMING_SOON',
}

export interface ITap extends Document {
  tapNumber: number;
  beer?: mongoose.Types.ObjectId;
  status: TapStatus;
  installedAt?: Date;
  estimatedKickDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const tapSchema = new Schema<ITap>(
  {
    tapNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 20,
    },
    beer: {
      type: Schema.Types.ObjectId,
      ref: 'Beer',
    },
    status: {
      type: String,
      enum: Object.values(TapStatus),
      default: TapStatus.ON,
      required: true,
    },
    installedAt: {
      type: Date,
    },
    estimatedKickDate: {
      type: Date,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure tap numbers are sequential and unique
tapSchema.index({ tapNumber: 1 }, { unique: true });

export const Tap = mongoose.model<ITap>('Tap', tapSchema);
