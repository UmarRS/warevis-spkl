import { Router } from "express";
import * as storeController from "../controllers/storeControllers";

const router = Router();

router.post("/createstore", storeController.createStoreController);
router.get("/getstorebyid/:id", storeController.getStoreByIdController);
router.get("/getallstores", storeController.getAllStoresController);
router.delete("/deletestore/:id", storeController.deleteStoreController);

export default router;
