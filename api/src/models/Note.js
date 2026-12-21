import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    content: { type: String, default: '' },
    tags: { type: [String], default: [] },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  {
    timestamps: true,                        // adds createdAt and updatedAt automatically
    toJSON: {
      transform(doc, ret) {                  // what the API sends: id instead of _id, no __v
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
  },
);

noteSchema.index({ owner: 1, createdAt: -1 }); // "my notes, newest first" stays fast
noteSchema.index({ title: 'text', content: 'text' }); // enables ?q= search

export const Note = mongoose.model('Note', noteSchema);
