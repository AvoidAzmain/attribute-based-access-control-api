import express from "express"
const router = express.Router()


// routes for view the project
router.get("/:id" , verifyToken , viewProject)

// routes for update the project
router.put("/:id" , verifyToken , updateProject)



export default router;