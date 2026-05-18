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
		<div className='d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light p-3'>
			<div
				className='w-100'
				style={{ maxWidth: "400px" }}>
				<div className='text-center mb-4'>
					<h1 className='display-6 text-primary'>Конференции.РФ</h1>
					<p className='text-muted'>Вход в систему</p>
				</div>

				{/* Форма */}
				<form
					onSubmit={submit}
					className='bg-white p-4 rounded shadow-sm'>
					<h3 className='mb-4 text-center'>Вход</h3>

					{error && (
						<div className='alert alert-danger p-2 mb-3 text-center small'>
							{error}
						</div>
					)}

					<div className='mb-3'>
						<label className='form-label'>Логин</label>
						<input
							type='text'
							className='form-control'
							placeholder='Введите логин'
							value={form.login}
							onChange={e => setForm({ ...form, login: e.target.value })}
							required
						/>
					</div>

					<div className='mb-3'>
						<label className='form-label'>Пароль</label>
						<input
							type='password'
							className='form-control'
							placeholder='Введите пароль'
							value={form.password}
							onChange={e => setForm({ ...form, password: e.target.value })}
							required
						/>
					</div>

					<button
						type='submit'
						className='btn btn-primary w-100 mb-3'>
						Войти
					</button>

					<p className='text-center text-muted small'>
						Еще не зарегистрированы?{" "}
						<Link
							to='/register'
							className='text-decoration-none'>
							Регистрация
						</Link>
					</p>
				</form>

				<div className='text-center mt-3'>
					<small className='text-muted'>
						Администратор: <code>Admin26</code> / <code>Demo20</code>
					</small>
				</div>
			</div>
		</div>
	)
}
