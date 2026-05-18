const jwt = require("jsonwebtoken")

module.exports =
	(roles = []) =>
	(req, res, next) => {
		console.log("🔐 Incoming request to protected route") // ←
		console.log("📎 Headers:", req.headers) // ←
		try {
			const header = req.headers.authorization
			if (!header) {
				console.log("❌ No Authorization header") // ←
				return res.status(401).json({ message: "Нет токена" })
			}

			console.log("📎 Token received:", header) // ←

			const token = header.split(" ")[1]
			if (!token) {
				console.log("❌ No token after split") // ←
				return res.status(401).json({ message: "Нет токена" })
			}

			const decoded = jwt.verify(token, process.env.JWT_SECRET)
			console.log("✅ Token verified:", decoded) // ←
			req.user = decoded

			if (roles.length && !roles.includes(decoded.role)) {
				console.log(`❌ Access denied: expected ${roles}, got ${decoded.role}`) // ←
				return res.status(403).json({ message: "Нет доступа" })
			}

			next()
		} catch (err) {
			console.error("❌ JWT Verify error:", err.message) // ←
			return res.status(401).json({ message: "Токен недействителен" })
		}
	}
