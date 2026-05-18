import { useEffect, useState } from "react"
import { api } from "../api/api"
import SliderBlock from "../components/SliderBlock"

export default function Dashboard() {
	const [bookings, setBookings] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		api
			.get("/bookings/my")
			.then(res => setBookings(res.data))
			.catch(err => console.error(err))
			.finally(() => setLoading(false))
	}, [])

	const canReview = status => {
		return status !== "Новая"
	}

	if (loading) {
		return (
			<div className='d-flex flex-column align-items-center justify-content-center min-vh-100'>
				<div
					className='spinner-border text-primary'
					role='status'>
					<span className='visually-hidden'>Загрузка...</span>
				</div>
				<p className='mt-3 text-muted'>Загрузка данных...</p>
			</div>
		)
	}

	return (
		<div className='container py-4'>
			<h2 className='mb-4 text-center'>Личный кабинет</h2>

			<SliderBlock />

			<div
				className='alert alert-info mt-4 mb-4'
				style={{ fontSize: "0.9rem" }}>
				📝 Отзыв можно оставить только после изменения статуса заявки
				администратором.
			</div>

			{bookings.length === 0 ? (
				<div className='text-center text-muted my-5'>
					<p>У вас пока нет заявок</p>
				</div>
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
										<strong>Помещение:</strong>
										<br />
										{b.Room?.name || "—"}
									</p>
									<p>
										<strong>Дата:</strong>
										<br />
										{new Date(b.startDate).toLocaleDateString("ru-RU")}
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

									{canReview(b.status) && !b.Review ? (
										<button
											className='btn btn-outline-primary btn-sm w-100'
											onClick={() =>
												(window.location.href = `/review/${b.id}`)
											}>
											Оставить отзыв
										</button>
									) : b.Review ? (
										<small className='text-success'>Отзыв оставлен</small>
									) : (
										<small className='text-muted'>Ожидает подтверждения</small>
									)}
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
