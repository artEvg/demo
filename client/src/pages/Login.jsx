import { useState } from "react"
import { api } from "../api/api"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
	const [form, setForm] = useState({ login: "", password: "" })
	const [error, setError] = useState("")
	const nav = useNavigate()

	const submit = async e => {
		e.preventDefault()
		try {
			const res = await api.post("/auth/login", form)
			localStorage.setItem("token", res.data.token)
			localStorage.setItem("user", JSON.stringify(res.data.user))
			if (res.data.user.role === "admin") nav("/admin")
			else nav("/dashboard")
		} catch (err) {
			setError(err.response?.data?.message || "Ошибка входа")
		}
	}

	return (
		<form onSubmit={submit}>
			<h2>Вход</h2>
			<input
				placeholder='Логин'
				value={form.login}
				onChange={e => setForm({ ...form, login: e.target.value })}
			/>
			<input
				placeholder='Пароль'
				type='password'
				value={form.password}
				onChange={e => setForm({ ...form, password: e.target.value })}
			/>
			{error && <div>{error}</div>}
			<button type='submit'>Войти</button>
			<Link to='/register'>Еще не зарегистрированы? Регистрация</Link>
		</form>
	)
}
