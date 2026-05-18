const router = require("express").Router()
const auth = require("../middleware/auth")
const { createReview } = require("../controllers/reviewController")

router.post("/", auth(["user"]), createReview)

module.exports = router
