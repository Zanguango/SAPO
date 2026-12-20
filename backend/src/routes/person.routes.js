const express = require("express");
const {
    list,
    getById,
    create
} = require("../controllers/person.controller");
const {
    requireAuthentication
} = require("../middleware/auth.middleware");
const {
    requirePermission
} = require("../middleware/authorization.middleware");

const router = express.Router();

router.use(requireAuthentication);
router.get("/", requirePermission("persona:read"), list);
router.get("/:id", requirePermission("persona:read"), getById);
router.post("/", requirePermission("persona:write"), create);

module.exports = router;
