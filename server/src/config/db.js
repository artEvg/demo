const { Sequelize } = require("sequelize")

const sequelize = new Sequelize({
	dialect: "sqlite",
	storage: "database.sqlite",
	logging: false,
	define: {
		constraints: false,
		freezeTableName: true,
	},
})

module.exports = sequelize
