const router = require("express").Router();
const c = require("../controllers/appointmentController");
router.get("/", c.list);
router.post("/", c.create);
router.patch("/:id/status", c.updateStatus);
router.delete("/:id", c.remove);
module.exports = router;
