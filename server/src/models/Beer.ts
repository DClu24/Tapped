import mongoose, { Document, Schema } from 'mongoose';

export interface IBeer extends Document {
  name: string;
  brewery: string;
  style: string;
  abv: number;
  ibu?: number;
  description: string;
  tags: string[];
  ingredients?: string[];
  seasonal: boolean;
  imageUrl?: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const beerSchema = new Schema<IBeer>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brewery: {
      type: String,
      required: true,
      trim: true,
    },
    style: {
      type: String,
      required: true,
      trim: true,
    },
    abv: {
      type: Number,
      required: true,
      min: 0,
      max: 20,
    },
    ibu: {
      type: Number,
      min: 0,
      max: 120,
    },
    description: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    ingredients: {
      type: [String],
      default: [],
    },
    seasonal: {
      type: Boolean,
      default: false,
    },
    imageUrl: {
      type: String,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster searches
beerSchema.index({ name: 'text', style: 'text', tags: 'text' });
beerSchema.index({ style: 1 });
beerSchema.index({ viewCount: -1 });

export const Beer = mongoose.model<IBeer>('Beer', beerSchema);
