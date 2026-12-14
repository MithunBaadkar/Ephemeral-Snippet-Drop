const express = require('express');
const { nanoid } = require('nanoid');
const Snippet = require('../models/Snippet');
const router = express.Router();
router.post('/', async (req, res, next) => { try { const { title, content, ttlMinutes = 60, burnAfterRead = false } = req.body; if (!content || !content.trim()) return res.status(400).json({ error: 'Content is required' }); const slug = nanoid(8); const expiresAt = new Date(Date.now() + Number(ttlMinutes) * 60000); const snippet = await Snippet.create({ slug, title: title ? title.trim() : 'Untitled Config', content, burnAfterRead: Boolean(burnAfterRead), expiresAt }); res.status(201).json({ slug: snippet.slug, expiresAt: snippet.expiresAt }); } catch (err) { next(err); } });
router.get('/:slug', async (req, res, next) => { try { const { slug } = req.params; const existing = await Snippet.findOne({ slug }); if (!existing || new Date() > existing.expiresAt) { if (existing) await Snippet.deleteOne({ _id: existing._id }); return res.status(404).json({ error: 'Snippet expired or does not exist' }); } if (existing.burnAfterRead) await Snippet.findOneAndDelete({ slug }); res.json({ title: existing.title, content: existing.content, burnAfterRead: existing.burnAfterRead, expiresAt: existing.expiresAt }); } catch (err) { next(err); } });
module.exports = router;
