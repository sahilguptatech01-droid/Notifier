import { Router } from "express";
import { createTentant } from "./tenant.controller";

export const router=Router()

router.post('/create',createTentant)