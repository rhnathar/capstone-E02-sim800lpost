import express from 'express';
import { CompostController } from '../controllers/compost_controller.js';

const router = express.Router();

router.post('/', CompostController.create);

export default router;
