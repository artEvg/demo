import { useState } from "react"
import { api } from "../api/api"

export default function BookingForm() {
	const [form, setForm] = useState({
		roomId: 1,
		startDate: "",
		paymentMethod: "Карта",
	})
	const [msg, setMsg] = useState("")

	const submit = async e => {
		e.preventDefault()
		await api.post("/bookings", form)
		setMsg("Заявка создана")
	}

	return (
		<form onSubmit={submit}>
			<h2>Оформление заявки</h2>
			<select
				value={form.roomId}
				onChange={e => setForm({ ...form, roomId: e.target.value })}>
				<option value='1'>Аудитория</option>
				<option value='2'>Коворкинг</option>
				<option value='3'>Кинозал</option>
			</select>
			<input
				placeholder='ДД.ММ.ГГГГ'
				value={form.startDate}
				onChange={e => setForm({ ...form, startDate: e.target.value })}
			/>
			<select
				value={form.paymentMethod}
				onChange={e => setForm({ ...form, paymentMethod: e.target.value })}>
				<option>Карта</option>
				<option>Наличные</option>
				<option>Безналичный расчет</option>
			</select>
			<button type='submit'>Отправить</button>
			{msg && <div>{msg}</div>}
		</form>
	)
}
