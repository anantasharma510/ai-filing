import mongoose, { Schema, Document } from 'mongoose';

export interface ICharacter extends Document {
  userId: mongoose.Types.ObjectId;
  imagePrompt: string;
  gender: string;
  image: string; // base64 image data
  voice: string;
  personality: string[];
  dob: string;
  bio: string;
  scenario: string;
  openingSentence: string;
  isPublic: boolean;
  characterType: 'realistic' | 'fantasy';
  createdAt: Date;
  updatedAt: Date;
}

const CharacterSchema = new Schema<ICharacter>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    imagePrompt: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['male', 'female'],
    },
    image: {
      type: String,
      required: true,
    },
    voice: {
      type: String,
      required: true,
    },
    personality: {
      type: [String],
      required: true,
    },
    dob: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      required: true,
    },
    scenario: {
      type: String,
      required: true,
    },
    openingSentence: {
      type: String,
      required: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    characterType: {
      type: String,
      required: true,
      enum: ['realistic', 'fantasy'],
    },
  },
  {
    timestamps: true,
  }
);

// Create index for faster queries
CharacterSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.Character ||
  mongoose.model<ICharacter>('Character', CharacterSchema);
