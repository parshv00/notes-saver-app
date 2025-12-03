const Note = require('../models/Note');

exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({
      pinned: -1,
      updatedAt: -1,
    });
    res.json(notes);
  } catch (err) {
    console.error('Get notes error:', err.message);
    res.status(500).send('Server error');
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, content = '', tags = [], pinned = false } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const note = new Note({
      user: req.user._id,
      title,
      content,
      tags,
      pinned,
    });

    await note.save();
    res.status(201).json(note);
  } catch (err) {
    console.error('Create note error:', err.message);
    res.status(500).send('Server error');
  }
};

exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    const { title, content, tags, pinned } = req.body;

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (tags !== undefined) note.tags = tags;
    if (pinned !== undefined) note.pinned = pinned;

    await note.save();
    res.json(note);
  } catch (err) {
    console.error('Update note error:', err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ message: 'Note removed' });
  } catch (err) {
    console.error('Delete note error:', err.message);
    res.status(500).send('Server error');
  }
};
