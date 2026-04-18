import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import { listBugs, createBug, updateBug, deleteBug } from '../controllers/bugController';

const router = Router();

router.use(protect);
router.get('/', listBugs);
router.post('/', createBug);
router.put('/:id', updateBug);
router.delete('/:id', deleteBug);

export default router;
