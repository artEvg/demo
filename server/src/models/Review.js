const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const Review = sequelize.define("Review", {
	text: { type: DataTypes.TEXT, allowNull: false },
	rating: { type: DataTypes.INTEGER, allowNull: false },
})

module.exports = Review
