const router = require("express").Router()
const auth = require("../middleware/auth")
const {
	createBooking,
	myBookings,
	allBookings,
	updateStatus,
} = require("../controllers/bookingController")

router.post("/", auth(["user"]), createBooking)
router.get("/my", auth(["user"]), myBookings)
router.get("/all", auth(["admin"]), allBookings)
router.patch("/:id/status", auth(["admin"]), updateStatus)

module.exports = router
