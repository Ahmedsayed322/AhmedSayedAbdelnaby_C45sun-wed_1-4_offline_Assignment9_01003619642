import NOTE from '../../Db/models/note.model.js';
import { ApiError } from '../../utils/index.js';

export const createNote = async (user, inputs) => {
  const { title, content } = inputs;
  await NOTE.create({
    title,
    content,
    userId: user.id,
  });
};

export const updateNote = async (req) => {
  const { noteId } = req.params;
  const { title, content } = req.body;
  const { user } = req;
  const note = await NOTE.findById(noteId);
  if (!note) {
    throw new ApiError('Note not found', 404);
  }
  const isOwner = user._id.equals(note.userId);
  if (!isOwner) {
    throw new ApiError('you are not the owner', 403);
  }
  const newNote = await NOTE.findByIdAndUpdate(
    noteId,
    {
      title,
      content,
    },
    {
      runValidators: true,
      new: true,
    },
  );
  // note.title = title ?? note.title;
  // note.content = content ?? note.content;
  // await note.save();
  // return note;
  return newNote;
};
export const replaceNote = async (req) => {
  const { noteId } = req.params;
  const { title, content } = req.body;
  const { user } = req;
  const note = await NOTE.findById(noteId);
  if (!note) {
    throw new ApiError('Note not found', 404);
  }
  const isOwner = user._id.equals(note.userId);
  if (!isOwner) {
    throw new ApiError('you are not the owner', 403);
  }
  const newNote = await NOTE.findOneAndReplace(
    { _id: noteId },
    { title, content, userId: user._id },
    {
      runValidators: true,
      new: true,
    },
  );
  // note.title = title;
  // note.content = content;
  // note.userId = user.id;
  // await note.save();
  return newNote;
};
export const updateAll = async (user, { title }) => {
  const notes = await NOTE.find({});
  if (!notes.length) {
    throw new ApiError('no notes found', 404);
  }
  await NOTE.updateMany({ userId: user.id }, { title });
};
export const deleteNote = async (noteId, user) => {
  const note = await NOTE.findById(noteId);
  if (!note) {
    throw new ApiError('Note not found', 404);
  }
  const isOwner = user._id.equals(note.userId);
  if (!isOwner) {
    throw new ApiError('you are not the owner', 403);
  }
  const deletedNote = await NOTE.findByIdAndDelete(noteId);
  return deletedNote;
};
export const paginateSort = async (query, user) => {
  const limit = Math.max(+query.limit || 5, 1);
  const page = Math.max(+query.page || 1, 1);
  const skip = (page - 1) * limit;
  const notes = await NOTE.find({ userId: user._id })
    .sort('-createdAt')
    .skip(skip)
    .limit(limit);
  return notes;
};
export const getNote = async (noteId, user) => {
  const note = await NOTE.findById(noteId);
  if (!note) {
    throw new ApiError('Note not found', 404);
  }
  const isOwner = user._id.equals(note.userId);
  if (!isOwner) {
    throw new ApiError('you are not the owner', 403);
  }
  return note;
};
export const getNotesByContent = async (content, user) => {
  const notes = await NOTE.find({
    userId: user._id,
    content: { $regex: content },
  });
  return notes;
};
export const notWithUser = async (user) => {
  const notes = await NOTE.find({ userId: user._id })
    .populate({
      path: 'userId',
      select: 'email -_id ',
    })
    .select('title userId createdAt');
  return notes;
};
export const aggregate = async (query, user) => {
  const { title } = query;
  const notes = await NOTE.aggregate([
    { $match: { userId: user._id } },
    ...(title ? [{ $match: { title: { $regex: title, $options: 'i' } } }] : []),

    {
      $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        as: 'user',
      },
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        title: 1,
        userId: 1,
        createdAt: 1,
        'user.name': 1,
        'user.email': 1,
      },
    },
  ]);
  return notes;
};
export const deleteAll = async (user) => {
  await NOTE.deleteMany({ userId: user.id });
};
