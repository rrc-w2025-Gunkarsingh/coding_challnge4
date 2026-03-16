import express from "express"
import authenticate from "../middleware/authenticate"
import authorize from "../middleware/authorize"
import * as controller from "../controllers/projectController"

const router = express.Router()

router.get("/", authenticate, controller.getProjects)

router.get("/:id", authenticate, controller.getProjectById)

router.post(
  "/",
  authenticate,
  authorize({ hasRole: ["admin", "lead"] }),
  controller.createProject
)

router.put(
  "/:id",
  authenticate,
  authorize({ hasRole: ["admin", "lead"] }),
  controller.updateProject
)

router.delete(
  "/:id",
  authenticate,
  authorize({ hasRole: ["admin"] }),
  controller.deleteProject
)

export default router