import { useEffect, useState } from "react"

export default function SliderBlock() {
	const images = ["/slider/1.jpg", "/slider/2.jpg", "/slider/3.jpg"]

	const [index, setIndex] = useState(0)

	useEffect(() => {
		const timer = setInterval(() => {
			setIndex(i => (i + 1) % images.length)
		}, 3000)
		return () => clearInterval(timer)
	}, [])

	return (
		<div
			className='position-relative mb-4'
			style={{ maxWidth: "390px", margin: "0 auto" }}>
			<img
				src={images[index]}
				alt='Слайд'
				className='w-100 rounded'
				style={{ height: "300px", objectFit: "cover" }}
			/>
			<div className='position-absolute bottom-0 start-50 translate-middle-x mb-2'>
				{images.map((_, i) => (
					<button
						key={i}
						className={`btn btn-sm ${i === index ? "btn-light" : "btn-outline-light"}`}
						style={{ width: "8px", height: "8px", padding: 0 }}
						onClick={() => setIndex(i)}
					/>
				))}
			</div>
			<button
				className='btn btn-outline-light position-absolute top-50 start-0 translate-middle-y'
				onClick={() => setIndex(i => (i - 1 + images.length) % images.length)}>
				◀
			</button>
			<button
				className='btn btn-outline-light position-absolute top-50 end-0 translate-middle-y'
				onClick={() => setIndex(i => (i + 1) % images.length)}>
				▶
			</button>
		</div>
	)
}
