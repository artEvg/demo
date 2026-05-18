import { useState } from "react"
import { api } from "../api/api"
import { Link, useNavigate } from "react-router-dom"

export default function Register() {
	const [form, setForm] = useState({
		login: "",
		password: "",
		fullName: "",
		phone: "",
		email: "",
	})
	const [error, setError] = useState("")
	const nav = useNavigate()

	const submit = async e => {
		e.preventDefault()
		try {
			await api.post("/auth/register", form)
			nav("/login")
		} catch (err) {
			setError(err.response?.data?.message || "Ошибка")
		}
	}

	return (
		<form onSubmit={submit}>
			<h2>Регистрация</h2>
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
			<input
				placeholder='ФИО'
				value={form.fullName}
				onChange={e => setForm({ ...form, fullName: e.target.value })}
			/>
			<input
				placeholder='Телефон'
				value={form.phone}
				onChange={e => setForm({ ...form, phone: e.target.value })}
			/>
			<input
				placeholder='E-mail'
				value={form.email}
				onChange={e => setForm({ ...form, email: e.target.value })}
			/>
			{error && <div>{error}</div>}
			<button type='submit'>Создать аккаунт</button>
			<Link to='/login'>Уже зарегистрированы? Вход</Link>
		</form>
	)
}
