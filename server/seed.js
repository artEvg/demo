const sequelize = require("./src/config/db")
const { User, Room, BookingRequest } = require("./src/models")
const bcrypt = require("bcryptjs")

async function seed() {
	try {
		await sequelize.authenticate()
		console.log("✅ Подключено к БД")

		await sequelize.sync({ force: true })
		console.log("✅ Таблицы пересозданы")

		const admin = await User.create({
			login: "Admin26",
			password: await bcrypt.hash("Demo20", 10),
			fullName: "Администратор",
			phone: "+79991234567",
			email: "admin@demo.ru",
			role: "admin",
		})

		const user = await User.create({
			login: "testuser",
			password: await bcrypt.hash("password123", 10),
			fullName: "Иван Петров",
			phone: "+79997654321",
			email: "user@test.ru",
			role: "user",
		})

		const room = await Room.create({
			name: "Переговорная A",
			description: "Зал на 10 человек",
			price: 5000,
			type: "Переговорная",
			capacity: 10,
		})

		const booking = await BookingRequest.create({
			userId: user.id,
			roomId: room.id,
			startDate: "2025-04-15",
			paymentMethod: "Карта",
			status: "Новая",
		})

		console.log("Админ, пользователь, комната и заявка созданы")
		console.log("Логин: Admin26 / Demo20")
		process.exit()
	} catch (err) {
		console.error("❌ Ошибка:", err)
		process.exit(1)
	}
}

seed()
