const { BookingRequest, Room, Review, User } = require("../models")

exports.createBooking = async (req, res) => {
	try {
		const { roomId, startDate, paymentMethod } = req.body

		if (!/^\d{2}\.\d{2}\.\d{4}$/.test(startDate)) {
			return res
				.status(400)
				.json({ message: "Дата должна быть в формате ДД.ММ.ГГГГ" })
		}

		const [day, month, year] = startDate.split(".")
		const isoDate = `${year}-${month}-${day}`

		const booking = await BookingRequest.create({
			userId: req.user.id,
			roomId,
			startDate: isoDate,
			paymentMethod,
			status: "Новая",
		})

		res.status(201).json(booking)
	} catch (error) {
		res.status(500).json({ message: "Ошибка создания заявки" })
	}
}

exports.myBookings = async (req, res) => {
	const bookings = await BookingRequest.findAll({
		where: { userId: req.user.id },
		include: [Room, Review],
		order: [["createdAt", "DESC"]],
	})
	res.json(bookings)
}

exports.allBookings = async (req, res) => {
	try {
		const bookings = await BookingRequest.findAll({
			include: [
				{
					model: User,
					attributes: ["fullName", "email", "phone"],
				},
				{
					model: Room,
					attributes: ["name", "description"],
				},
			],
			order: [["createdAt", "DESC"]],
		})
		res.json(bookings)
	} catch (err) {
		res.status(500).json({ message: "Ошибка загрузки заявок" })
	}
}

exports.updateStatus = async (req, res) => {
	try {
		const { id } = req.params
		const { status } = req.body
		await BookingRequest.update({ status }, { where: { id } })
		res.json({ message: "Статус обновлён" })
	} catch {
		res.status(500).json({ message: "Ошибка обновления" })
	}
}
