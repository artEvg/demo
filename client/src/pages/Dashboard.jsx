import { useEffect, useState } from "react"
import { api } from "../api/api"
import SliderBlock from "../components/SliderBlock"

export default function Dashboard() {
	const [bookings, setBookings] = useState([])

	useEffect(() => {
		api.get("/bookings/my").then(res => setBookings(res.data))
	}, [])

	return (
		<div style={{ padding: "16px" }}>
			<h2>Личный кабинет</h2>

			<SliderBlock />

			{bookings.map(b => (
				<div
					key={b.id}
					style={{
						marginBottom: "12px",
						padding: "12px",
						border: "1px solid #ddd",
						borderRadius: "10px",
					}}>
					<div>Помещение: {b.Room?.name}</div>
					<div>Дата: {b.startDate}</div>
					<div>Статус: {b.status}</div>
				</div>
			))}
		</div>
	)
}
