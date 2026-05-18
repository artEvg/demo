import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap"
import { NavLink, useNavigate } from "react-router-dom"

export default function AppNavbar() {
	const navigate = useNavigate()
	const user = JSON.parse(localStorage.getItem("user") || "null")

	const logout = () => {
		localStorage.removeItem("token")
		localStorage.removeItem("user")
		navigate("/login")
	}

	return (
		<Navbar
			expand='lg'
			variant='dark'
			className='shadow-sm'
			style={{ background: "linear-gradient(90deg, #0d6efd, #0a58ca)" }}>
			<Container>
				<Navbar.Brand
					as={NavLink}
					to='/'
					className='fw-bold'>
					Конференции.РФ
				</Navbar.Brand>

				<Navbar.Toggle aria-controls='main-navbar' />
				<Navbar.Collapse id='main-navbar'>
					<Nav className='me-auto'>
						<Nav.Link
							as={NavLink}
							to='/'
							end>
							Главная
						</Nav.Link>
						<Nav.Link
							as={NavLink}
							to='/booking'>
							Оформить заявку
						</Nav.Link>
						{user?.role === "admin" && (
							<Nav.Link
								as={NavLink}
								to='/admin'>
								Панель администратора
							</Nav.Link>
						)}
					</Nav>

					<Nav className='ms-auto align-items-lg-center gap-2'>
						{!user ? (
							<>
								<Nav.Link
									as={NavLink}
									to='/login'>
									Вход пользователя
								</Nav.Link>
								<Nav.Link
									as={NavLink}
									to='/admin-login'>
									Вход администратора
								</Nav.Link>
								<Nav.Link
									as={NavLink}
									to='/register'
									className='btn btn-light btn-sm text-primary px-3'>
									Регистрация
								</Nav.Link>
							</>
						) : (
							<NavDropdown
								title={user.fullName || user.login}
								id='user-dropdown'
								align='end'>
								<NavDropdown.Item
									as={NavLink}
									to='/dashboard'>
									Личный кабинет
								</NavDropdown.Item>
								{user.role === "admin" && (
									<NavDropdown.Item
										as={NavLink}
										to='/admin'>
										Админ-панель
									</NavDropdown.Item>
								)}
								<NavDropdown.Divider />
								<NavDropdown.Item onClick={logout}>Выход</NavDropdown.Item>
							</NavDropdown>
						)}
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	)
}
