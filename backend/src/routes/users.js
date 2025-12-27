import { Router } from 'express';

const router = Router();

// TODO: Replace dummy handlers with real controller logic.
router.get('/', (req, res) => {
  res.json({ message: 'List of users will appear here' });
});

export default router;
