import { useEffect, useState } from "react"
import { api } from "../api/api"

export default function AdminPanel() {
	const [bookings, setBookings] = useState([])
	const [loading, setLoading] = useState(true)
	const [sortBy, setSortBy] = useState("date-desc")
	const [filterStatus, setFilterStatus] = useState("")

	const loadBookings = async () => {
		try {
			const res = await api.get("/bookings/all")
			setBookings(res.data)
		} catch (err) {
			console.error(err)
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
			alert("Ошибка изменения статуса")
		}
	}

	useEffect(() => {
		loadBookings()
	}, [])

	const filteredAndSortedBookings = bookings
		.filter(b => !filterStatus || b.status === filterStatus)
		.sort((a, b) => {
			if (sortBy === "date-asc") {
				return new Date(a.startDate) - new Date(b.startDate)
			} else {
				return new Date(b.startDate) - new Date(a.startDate)
			}
		})

	if (loading) return <div className='text-center p-4'>Загрузка...</div>

	return (
		<div className='container py-4'>
			<h2>Панель администратора</h2>

			<div className='mb-4 d-flex flex-wrap gap-3'>
				<div>
					<label className='form-label'>Сортировать по дате</label>
					<select
						className='form-select'
						value={sortBy}
						onChange={e => setSortBy(e.target.value)}>
						<option value='date-desc'>Сначала новые</option>
						<option value='date-asc'>Сначала старые</option>
					</select>
				</div>

				<div>
					<label className='form-label'>Фильтр по статусу</label>
					<select
						className='form-select'
						value={filterStatus}
						onChange={e => setFilterStatus(e.target.value)}>
						<option value=''>Все</option>
						<option value='Новая'>Новая</option>
						<option value='Мероприятие назначено'>Мероприятие назначено</option>
						<option value='Мероприятие завершено'>Мероприятие завершено</option>
					</select>
				</div>
			</div>

			{filteredAndSortedBookings.length === 0 ? (
				<div className='alert alert-info'>Заявок не найдено</div>
			) : (
				<div className='row g-3'>
					{filteredAndSortedBookings.map(b => (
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
										{b.User?.fullName || "—"}
									</p>
									<p>
										<strong>Комната:</strong>
										<br />
										{b.Room?.name || "—"}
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
											Назначить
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
