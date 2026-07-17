import { Router } from "express";
import { addJob,getJob } from "./reqhandler.js";
const router = Router()

router.post('/jobs',addJob)
router.get('/jobs',getJob)
export default router