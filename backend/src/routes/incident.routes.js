const express = require("express");
const {catalogs, create} = require("../controllers/incident.controller");
const {requireAuthentication} = require("../middleware/auth.middleware");
const {requirePermission} = require("../middleware/authorization.middleware");

const router = express.Router();
router.use(requireAuthentication);
router.get("/catalogos", requirePermission("incident:read"), catalogs);
router.post("/", requirePermission("incident:create"), create);
module.exports = router;
