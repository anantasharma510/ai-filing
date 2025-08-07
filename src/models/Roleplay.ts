import mongoose, { Schema, Document } from 'mongoose';

export interface IRoleplayMessage {
  id: string;
  text: string;
  sender: 'user' | 'character';
  timestamp: Date;
  image?: string;
  isImageRequest?: boolean;
}

export interface IRoleplay extends Document {
  userId: mongoose.Types.ObjectId;
  characterId: mongoose.Types.ObjectId;
  scenarioId?: string;
  scenarioTitle?: string;
  scenarioDescription?: string;
  messages: IRoleplayMessage[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isActive: boolean;
  unblurredImages: string[];
  createdAt: Date;
  updatedAt: Date;
}

const RoleplayMessageSchema = new Schema<IRoleplayMessage>({
  id: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  sender: {
    type: String,
    required: true,
    enum: ['user', 'character'],
  },
  timestamp: {
    type: Date,
    required: true,
    default: Date.now,
  },
  image: {
    type: String,
    required: false,
  },
  isImageRequest: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const RoleplaySchema = new Schema<IRoleplay>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    characterId: {
      type: Schema.Types.ObjectId,
      ref: 'Character',
      required: true,
    },
    messages: [RoleplayMessageSchema],
    lastMessage: {
      type: String,
      default: '',
    },
    lastMessageTime: {
      type: Date,
      default: Date.now,
    },
    unreadCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    scenarioId: {
      type: String,
    },
    scenarioTitle: {
      type: String,
    },
    scenarioDescription: {
      type: String,
    },
    unblurredImages: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Create compound index for faster queries
RoleplaySchema.index({ userId: 1, characterId: 1 }, { unique: true });
RoleplaySchema.index({ userId: 1, lastMessageTime: -1 });

export default mongoose.models.Roleplay ||
  mongoose.model<IRoleplay>('Roleplay', RoleplaySchema);
