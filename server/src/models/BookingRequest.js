const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const BookingRequest = sequelize.define("BookingRequest", {
	startDate: { type: DataTypes.DATEONLY, allowNull: false },
	paymentMethod: { type: DataTypes.STRING, allowNull: false },
	status: {
		type: DataTypes.ENUM(
			"Новая",
			"Мероприятие назначено",
			"Мероприятие завершено",
		),
		allowNull: false,
		defaultValue: "Новая",
	},
})

module.exports = BookingRequest
