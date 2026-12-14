const mongoose = require('mongoose');
const snippetSchema = new mongoose.Schema({ slug: { type: String, required: true, unique: true }, title: { type: String, default: 'Untitled Config' }, content: { type: String, required: true }, burnAfterRead: { type: Boolean, default: false }, expiresAt: { type: Date, required: true, index: { expires: 0 } } }, { timestamps: true });
module.exports = mongoose.model('Snippet', snippetSchema);
