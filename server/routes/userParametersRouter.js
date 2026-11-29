import { Router } from "express";

const router = Router()

import { 
    createUserParameters,
    getUserParameters
} from "../controllers/userParametersController.js";

import authMiddleware from '../middlewares/authMiddleware.js'

router.post('/', authMiddleware, createUserParameters)
router.get('/', authMiddleware, getUserParameters)

export default router