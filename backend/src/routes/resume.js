import { Router } from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';

import User from '../models/User.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// very naive skills list; replace with better NLP later
const KNOWN_SKILLS = [
  'javascript', 'react', 'node', 'python', 'java', 'c++', 'c#', 'sql', 'mongodb',
  'aws', 'docker', 'kubernetes', 'typescript', 'git', 'css', 'html', 'redux',
  'express', 'graphql', 'swift', 'dart', 'flutter', 'go', 'rust', 'machine learning'
];

function extractSkills(text) {
  const lower = text.toLowerCase();
  const found = new Set();
  KNOWN_SKILLS.forEach(skill => {
    if (lower.includes(skill)) found.add(skill);
  });
  return Array.from(found);
}

// POST /api/resume/upload with form-data: resume (pdf), userId
router.post('/upload', upload.single('resume'), async (req, res) => {
  const { userId } = req.body;
  if (!userId || !req.file) return res.status(400).json({ error: 'Missing userId or file' });

  try {
    const data = await pdfParse(req.file.buffer);
    const skills = extractSkills(data.text);

    const user = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { skills: { $each: skills } } },
      { new: true }
    );

    res.json({ parsedSkills: skills, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to parse resume' });
  }
});

export default router;
