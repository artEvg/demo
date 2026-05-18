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
			setError(err.response?.data?.message || "Ошибка регистрации")
		}
	}

	return (
		<div className='d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light p-3'>
			<div
				className='w-100'
				style={{ maxWidth: "400px" }}>
				<div className='text-center mb-4'>
					<h1 className='display-6 text-primary'>Конференции.РФ</h1>
					<p className='text-muted'>Создайте аккаунт</p>
				</div>

				<form
					onSubmit={submit}
					className='bg-white p-4 rounded shadow-sm'>
					<h3 className='mb-4 text-center'>Регистрация</h3>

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
							placeholder='ivan_Ivanovich'
							value={form.login}
							onChange={e => setForm({ ...form, login: e.target.value })}
							minLength={6}
							pattern='[a-zA-Z0-9]+'
							title='Только латинские буквы и цифры, минимум 6 символов'
							required
						/>
					</div>

					<div className='mb-3'>
						<label className='form-label'>Пароль</label>
						<input
							type='password'
							className='form-control'
							placeholder='••••••••'
							value={form.password}
							onChange={e => setForm({ ...form, password: e.target.value })}
							minLength={8}
							required
						/>
					</div>

					<div className='mb-3'>
						<label className='form-label'>ФИО</label>
						<input
							type='text'
							className='form-control'
							placeholder='Иванов Иван Иванович'
							value={form.fullName}
							onChange={e => setForm({ ...form, fullName: e.target.value })}
							required
						/>
					</div>

					<div className='mb-3'>
						<label className='form-label'>Телефон</label>
						<input
							type='tel'
							className='form-control'
							placeholder='+7 (999) 123-45-67'
							value={form.phone}
							onChange={e => setForm({ ...form, phone: e.target.value })}
							pattern='^\+7\s?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$'
							title='Введите номер в формате +7 (XXX) XXX-XX-XX'
							required
						/>
					</div>

					<div className='mb-3'>
						<label className='form-label'>E-mail</label>
						<input
							type='email'
							className='form-control'
							placeholder='example@domain.com'
							value={form.email}
							onChange={e => setForm({ ...form, email: e.target.value })}
							required
						/>
					</div>

					<button
						type='submit'
						className='btn btn-primary w-100 mb-3'>
						Создать аккаунт
					</button>

					<p className='text-center text-muted small'>
						Уже зарегистрированы?{" "}
						<Link
							to='/login'
							className='text-decoration-none'>
							Вход
						</Link>
					</p>
				</form>
			</div>
		</div>
	)
}
