import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage {
  id: string;
  text: string;
  sender: 'user' | 'character';
  timestamp: Date;
  image?: string;
  isImageRequest?: boolean;
}

export interface IChat extends Document {
  userId: mongoose.Types.ObjectId;
  characterId: mongoose.Types.ObjectId;
  messages: IMessage[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isActive: boolean;
  unblurredImages: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>({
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

const ChatSchema = new Schema<IChat>(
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
    messages: [MessageSchema],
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
ChatSchema.index({ userId: 1, characterId: 1 }, { unique: true });
ChatSchema.index({ userId: 1, lastMessageTime: -1 });

export default mongoose.models.Chat ||
  mongoose.model<IChat>('Chat', ChatSchema);
