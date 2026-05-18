const app = require("./app")
const sequelize = require("./config/db")
const { User } = require("./models")
const bcrypt = require("bcryptjs")

const PORT = process.env.PORT || 3000

async function createAdminIfNotExists() {
	const adminLogin = "Admin26"
	const admin = await User.findOne({ where: { login: adminLogin } })
	if (!admin) {
		await User.create({
			login: adminLogin,
			password: await bcrypt.hash("Demo20", 10),
			fullName: "Администратор",
			phone: "+79991234567",
			email: "admin@demo.ru",
			role: "admin",
		})
		console.log("✅ Админ-аккаунт создан: Admin26 / Demo20")
	}
}

async function startServer() {
	try {
		await sequelize.authenticate()
		console.log("✅ Database connected")

		// await sequelize.sync({ alter: true })
		// console.log("✅ Tables synced with { alter: true }")

		await createAdminIfNotExists()

		app.listen(PORT, () => {
			console.log(`🚀 Сервер запущен на http://localhost:${PORT}`)
		})
	} catch (err) {
		console.error("❌ Ошибка при запуске сервера:", err)
		process.exit(1)
	}
}

startServer()
