const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const Room = sequelize.define("Room", {
	name: { type: DataTypes.STRING, allowNull: false },
	type: {
		type: DataTypes.ENUM("auditorium", "coworking", "cinema"),
		allowNull: false,
	},
	capacity: { type: DataTypes.INTEGER, allowNull: false },
	description: { type: DataTypes.TEXT },
})

module.exports = Room
