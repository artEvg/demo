import { useEffect, useState } from "react"
import { api } from "../api/api"

export default function AdminPanel() {
	const [bookings, setBookings] = useState([])
	const [loading, setLoading] = useState(true)

	const loadBookings = async () => {
		try {
			const res = await api.get("/bookings/all")
			setBookings(res.data)
		} catch (err) {
			alert("Ошибка загрузки заявок. Проверьте, вошли ли вы как админ.")
		} finally {
			setLoading(false)
		}
	}

	const changeStatus = async (id, status) => {
		if (!window.confirm(`Изменить статус заявки #${id} на "${status}"?`)) return

		try {
			await api.patch(`/bookings/${id}/status`, { status })
			loadBookings()
		} catch (err) {
			alert("Ошибка изменения статуса. Возможно, нет доступа.")
		}
	}

	useEffect(() => {
		loadBookings()
	}, [])

	if (loading) return <div className='text-center p-4'>Загрузка заявок...</div>

	return (
		<div className='container py-4'>
			<h2 className='mb-4'>Панель администратора</h2>

			{bookings.length === 0 ? (
				<div className='alert alert-info'>Заявок пока нет</div>
			) : (
				<div className='row g-3'>
					{bookings.map(b => (
						<div
							key={b.id}
							className='col-12 col-md-6 col-lg-4'>
							<div className='card shadow-sm h-100'>
								<div className='card-body'>
									<h5 className='card-title'>Заявка #{b.id}</h5>

									<p>
										<strong>Дата:</strong>{" "}
										{new Date(b.startDate).toLocaleDateString("ru-RU")}
									</p>

									<p>
										<strong>Пользователь:</strong>
										<br />
										<span className='text-primary'>{b.User?.fullName}</span>
										<br />
										<small className='text-muted'>{b.User?.email}</small>
									</p>

									<p>
										<strong>Комната:</strong>
										<br />
										<span className='text-success'>{b.Room?.name}</span>
									</p>

									<p>
										<strong>Статус:</strong>{" "}
										<span
											className={`badge ${
												b.status === "Новая"
													? "bg-secondary"
													: b.status === "Мероприятие назначено"
														? "bg-primary"
														: "bg-success"
											}`}>
											{b.status}
										</span>
									</p>

									<div className='mt-3 d-grid gap-2'>
										<button
											className='btn btn-outline-primary btn-sm'
											onClick={() =>
												changeStatus(b.id, "Мероприятие назначено")
											}
											disabled={b.status === "Мероприятие назначено"}>
											Назначить мероприятие
										</button>
										<button
											className='btn btn-outline-success btn-sm'
											onClick={() =>
												changeStatus(b.id, "Мероприятие завершено")
											}
											disabled={b.status === "Мероприятие завершено"}>
											Завершить
										</button>
										<button
											className='btn btn-outline-warning btn-sm'
											onClick={() => changeStatus(b.id, "Новая")}
											disabled={b.status === "Новая"}>
											Сбросить
										</button>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
