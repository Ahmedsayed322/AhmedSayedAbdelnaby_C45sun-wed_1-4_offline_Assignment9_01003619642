import mongoose, { model, Schema, Types } from 'mongoose';

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    userId: {
      type: Types.ObjectId,
      ref: 'user',
      required: true,
    },
  },
  {
    timestamps: true,
    strictQuery: true,
    // toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
const NOTE = mongoose.models.note || model('note', noteSchema);
export default NOTE;

// title (String, required)
// • content(String, required)
// • userId (ref to Users, required)
// • createdAt(Timestamp)
// • updatedAt (Timestamp)
