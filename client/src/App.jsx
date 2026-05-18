import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Layout from "./layouts/Layout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import BookingForm from "./pages/BookingForm"
import AdminPanel from "./pages/AdminPanel"
import PrivateRoute from "./routes/PrivateRoute"

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route
						path='/'
						element={<Home />}
					/>

					<Route element={<PrivateRoute />}>
						<Route
							path='/dashboard'
							element={<Dashboard />}
						/>
						<Route
							path='/booking'
							element={<BookingForm />}
						/>
						<Route
							path='/admin'
							element={<AdminPanel />}
						/>
					</Route>
				</Route>

				<Route
					path='/login'
					element={<Login />}
				/>
				<Route
					path='/register'
					element={<Register />}
				/>

				<Route
					path='*'
					element={
						<Navigate
							to='/'
							replace
						/>
					}
				/>
			</Routes>
		</BrowserRouter>
	)
}
