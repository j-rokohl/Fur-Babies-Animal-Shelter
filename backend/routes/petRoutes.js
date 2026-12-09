import express from "express";

import {
  getAllPets,
  getPet,
  createPet,
  updatePet,
  deletePet,
} from "../controllers/petController.js";
import {
  checkPet,
  validatePetBody,
} from "../middleware/petMiddleware.js";
import verifyJWT from "../middleware/verifyJWT.js";
import verifyAdmin from "../middleware/verifyRoles.js";

const router = express.Router();

// Runs whenever an API route contains :id
router.param("id", checkPet);

router
  .route("/")
  .get(getAllPets)
  // authentication middleware
  .post(verifyJWT, verifyAdmin, validatePetBody, createPet);

router
  .route("/:id")
  .get(getPet)
  // authentication middleware
  .patch(verifyJWT, verifyAdmin, validatePetBody, updatePet)
  .delete(verifyJWT, verifyAdmin, deletePet);

export default router;