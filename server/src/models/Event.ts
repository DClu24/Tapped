import mongoose, { Document, Schema } from 'mongoose';

export enum EventType {
  TRIVIA = 'TRIVIA',
  LIVE_MUSIC = 'LIVE_MUSIC',
  FOOD_TRUCK = 'FOOD_TRUCK',
  SPECIAL_RELEASE = 'SPECIAL_RELEASE',
  COMMUNITY = 'COMMUNITY',
  OTHER = 'OTHER',
}

export interface IEvent extends Document {
  title: string;
  type: EventType;
  description: string;
  date: Date;
  startTime: string;
  endTime?: string;
  featured: boolean;
  details?: {
    artist?: string;
    foodTruck?: string;
    beers?: mongoose.Types.ObjectId[];
    prizeInfo?: string;
    requiresRegistration?: boolean;
    registrationUrl?: string;
  };
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(EventType),
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    details: {
      artist: String,
      foodTruck: String,
      beers: [{ type: Schema.Types.ObjectId, ref: 'Beer' }],
      prizeInfo: String,
      requiresRegistration: Boolean,
      registrationUrl: String,
    },
    imageUrl: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index for querying upcoming events
eventSchema.index({ date: 1 });
eventSchema.index({ featured: -1, date: 1 });

export const Event = mongoose.model<IEvent>('Event', eventSchema);
