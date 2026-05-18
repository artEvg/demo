import { useState } from "react"
import { api } from "../api/api"

export default function BookingForm() {
	const [form, setForm] = useState({
		roomId: 1,
		startDate: "",
		paymentMethod: "Карта",
	})
	const [msg, setMsg] = useState("")
	const [error, setError] = useState("")

	const rooms = [
		{ id: 1, name: "Аудитория", desc: "До 30 человек, проектор, Wi-Fi" },
		{ id: 2, name: "Коворкинг", desc: "Открытая зона, столы, розетки" },
		{ id: 3, name: "Кинозал", desc: "50 мест, экран 4K, звук 5.1" },
	]

	const submit = async e => {
		e.preventDefault()

		if (!form.startDate) {
			setError("Укажите дату начала")
			return
		}

		try {
			await api.post("/bookings", form)
			setMsg("✅ Заявка успешно создана! Ожидайте подтверждения.")
			setError("")
			setForm({ roomId: 1, startDate: "", paymentMethod: "Карта" })
		} catch (err) {
			setError(err.response?.data?.message || "Ошибка при отправке заявки")
			setMsg("")
		}
	}

	return (
		<div className='d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light p-3'>
			<div
				className='w-100'
				style={{ maxWidth: "500px" }}>
				<h2 className='text-center mb-4 text-primary'>Оформление заявки</h2>

				<form
					onSubmit={submit}
					className='bg-white p-4 rounded shadow-sm'>
					<div className='mb-4'>
						<label className='form-label'>Выберите помещение</label>
						<select
							className='form-select'
							value={form.roomId}
							onChange={e =>
								setForm({ ...form, roomId: Number(e.target.value) })
							}
							required>
							{rooms.map(room => (
								<option
									key={room.id}
									value={room.id}>
									{room.name} — {room.desc}
								</option>
							))}
						</select>
					</div>

					<div className='mb-4'>
						<label className='form-label'>Дата начала мероприятия</label>
						<input
							type='text'
							className={`form-control ${error && !form.startDate ? "is-invalid" : ""}`}
							placeholder='Например: 25.06.2026'
							value={form.startDate}
							onChange={e => setForm({ ...form, startDate: e.target.value })}
							pattern='\d{2}\.\d{2}\.\d{4}'
							title='Введите дату в формате ДД.ММ.ГГГГ'
							required
						/>
						<div className='form-text text-muted'>
							Укажите дату в формате <strong>ДД.ММ.ГГГГ</strong>
						</div>
						{error && !form.startDate && (
							<div className='invalid-feedback'>{error}</div>
						)}
					</div>

					<div className='mb-4'>
						<label className='form-label'>Способ оплаты</label>
						<select
							className='form-select'
							value={form.paymentMethod}
							onChange={e =>
								setForm({ ...form, paymentMethod: e.target.value })
							}>
							<option>Карта</option>
							<option>Наличные</option>
							<option>Безналичный расчет</option>
						</select>
					</div>

					<button
						type='submit'
						className='btn btn-primary w-100 mb-3'>
						Отправить заявку
					</button>

					{msg && (
						<div className='alert alert-success p-2 text-center small'>
							{msg}
						</div>
					)}
				</form>

				<div className='text-center mt-3'>
					<small className='text-muted'>
						Заявка будет отправлена на проверку администратору.
					</small>
				</div>
			</div>
		</div>
	)
}
