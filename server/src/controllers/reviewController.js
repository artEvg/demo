const { Review, BookingRequest } = require("../models")

exports.createReview = async (req, res) => {
	try {
		const { bookingRequestId, text, rating } = req.body
		const booking = await BookingRequest.findByPk(bookingRequestId)
		if (!booking || booking.userId !== req.user.id) {
			return res.status(403).json({ message: "Недоступно" })
		}
		if (booking.status === "Новая") {
			return res.status(400).json({
				message:
					"Отзыв доступен только после изменения статуса администратором",
			})
		}

		const review = await Review.create({
			userId: req.user.id,
			bookingRequestId,
			text,
			rating,
		})
		res.status(201).json(review)
	} catch {
		res.status(500).json({ message: "Ошибка создания отзыва" })
	}
}
