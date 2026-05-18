const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { User } = require("../models")

const createToken = user =>
	jwt.sign(
		{ id: user.id, role: user.role, login: user.login },
		process.env.JWT_SECRET,
		{ expiresIn: "7d" },
	)

exports.register = async (req, res) => {
	try {
		const { login, password, fullName, phone, email } = req.body

		if (!/^[a-zA-Z0-9]{6,}$/.test(login)) {
			return res.status(400).json({
				message: "Логин должен содержать латиницу и цифры, минимум 6 символов.",
			})
		}
		if (!password || password.length < 8) {
			return res
				.status(400)
				.json({ message: "Пароль должен быть не короче 8 символов." })
		}

		const exists = await User.findOne({ where: { login } })
		if (exists) {
			return res.status(400).json({ message: "Логин уже занят." })
		}

		const hash = await bcrypt.hash(password, 10)

		const user = await User.create({
			login,
			password: hash,
			fullName,
			phone,
			email,
			role: "user",
		})

		return res
			.status(201)
			.json({ message: "Регистрация успешна", userId: user.id })
	} catch (e) {
		return res.status(500).json({ message: "Ошибка регистрации" })
	}
}

exports.login = async (req, res) => {
	try {
		const { login, password } = req.body
		const user = await User.findOne({ where: { login } })
		if (!user)
			return res.status(401).json({ message: "Неверный логин или пароль" })

		const ok = await bcrypt.compare(password, user.password)
		if (!ok)
			return res.status(401).json({ message: "Неверный логин или пароль" })

		const token = createToken(user)
		return res.json({
			token,
			user: {
				id: user.id,
				login: user.login,
				role: user.role,
				fullName: user.fullName,
			},
		})
	} catch (e) {
		return res.status(500).json({ message: "Ошибка входа" })
	}
}
