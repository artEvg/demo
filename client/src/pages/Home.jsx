import { Link } from "react-router-dom"

export default function Home() {
	return (
		<div className='container py-4'>
			<h1 className='mb-3 text-center'>Портал «Конференции.РФ»</h1>
			<p className='text-center mb-4 text-muted'>
				Бронирование помещений для конференций, оставление отзывов и управление
				заявками в одном месте.
			</p>

			<div className='row justify-content-center mb-5'>
				<div className='col-lg-8 text-center'>
					<p>
						Наш сервис помогает быстро и удобно забронировать переговорные,
						конференц-залы и рабочие помещения в бизнес-центрах по всей России.
						Подайте заявку онлайн — администратор свяжется с вами для
						подтверждения.
					</p>
				</div>
			</div>

			<div className='row g-4 mb-5'>
				<div className='col-md-4 text-center'>
					<div className='p-3 bg-light rounded shadow-sm h-100'>
						<h3>Удобное бронирование</h3>
						<p>
							Выберите дату и зал — отправьте заявку за пару кликов. Никаких
							звонков и очередей.
						</p>
					</div>
				</div>
				<div className='col-md-4 text-center'>
					<div className='p-3 bg-light rounded shadow-sm h-100'>
						<h3>Подтверждение от админа</h3>
						<p>
							Администратор проверит заявку и сообщит вам о назначении
							мероприятия.
						</p>
					</div>
				</div>
				<div className='col-md-4 text-center'>
					<div className='p-3 bg-light rounded shadow-sm h-100'>
						<h3>Отзывы и рейтинг</h3>
						<p>
							Оцените проведённое мероприятие и помогите другим выбрать лучший
							зал.
						</p>
					</div>
				</div>
			</div>

			<div className='text-center mb-5'>
				<Link
					to='/login'
					className='btn btn-primary btn-lg me-3'>
					Войти
				</Link>
				<Link
					to='/register'
					className='btn btn-outline-primary btn-lg'>
					Зарегистрироваться
				</Link>
			</div>
		</div>
	)
}
