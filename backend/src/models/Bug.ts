import { Schema, model, Document, Types } from 'mongoose';

export interface IBug extends Document {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'closed';
  screenshot?: string;
  reporter: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const bugSchema = new Schema<IBug>({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['open', 'in-progress', 'closed'], default: 'open' },
  screenshot: { type: String },
  reporter: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true,
});

export default model<IBug>('Bug', bugSchema);
