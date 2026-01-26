import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { api } from './services/api'
import './App.css'

interface User {
  id: number
  name: string
  email: string
  phone: string
}

function AppRoutes() {
  const navigate = useNavigate()

  const [users, setUsers] = useState<User[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  })

  const USERS_PER_PAGE = 6
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(users.length / USERS_PER_PAGE)
  const startIndex = (currentPage - 1) * USERS_PER_PAGE
  const endIndex = startIndex + USERS_PER_PAGE
  const paginatedUsers = users.slice(startIndex, endIndex)

  const loadUsers = async () => {
    const response = await api.get<User[]>('/users')
    setUsers(response.data)
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadUsers()
    }
  }, [isAuthenticated])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const login = (e: React.FormEvent) => {
    e.preventDefault()

    if (form.email && form.password) {
      setIsAuthenticated(true)
      navigate('/dashboard')
    }
  }

  const register = async (e: React.FormEvent) => {
    e.preventDefault()

    await api.post('/users', {
      name: form.name,
      email: form.email,
      phone: form.phone
    })

    alert('Usuário cadastrado com sucesso!')
    setForm({ name: '', email: '', phone: '', password: '' })

    handleFlip('/')
  }

  const logout = () => {
    setIsAuthenticated(false)
    setForm({ name: '', email: '', phone: '', password: '' })
    handleFlip('/')
  }

  const handleFlip = (path: string) => {
    setIsFlipping(true)

    setTimeout(() => {
      navigate(path)
      setIsFlipping(false)
    }, 300)
  }

  return (
    <>
      <div className='page'>
        {/* BACKGROUND */}
        <div className="background">
          {Array.from({ length: 50 }).map((_, i) => (
            <span key={i}></span>
          ))}
        </div>

        <Routes>
          {/* LOGIN */}
          <Route
            path="/"
            element={
              !isAuthenticated ? (
                <div className={`container ${isFlipping ? 'flip' : ''}`}>
                  <h1>Login</h1>

                  <form onSubmit={login}>
                    <input
                      name="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="password"
                      name="password"
                      placeholder="Senha"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />

                    <button type="submit">Entrar</button>
                  </form>

                  <div className='smallbutton'>
                    <button style={{ marginTop: 12 }} onClick={() => handleFlip('/register')}>
                      Criar conta
                    </button>
                  </div>
                </div>
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />

          {/* CADASTRO */}
          <Route
            path="/register"
            element={
              <div className={`container ${isFlipping ? 'flip' : ''}`}>
                <h1>Cadastro</h1>

                <form onSubmit={register}>
                  <input
                    name="name"
                    placeholder="Nome"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    name="phone"
                    placeholder="Telefone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="password"
                    name="password"
                    placeholder="Senha"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />

                  <button type="submit">Cadastrar</button>
                </form>

                <div className='smallbutton'>
                  <button style={{ marginTop: 12 }} onClick={() => handleFlip('/')}>
                    Voltar para login
                  </button>
                </div>
              </div>
            }
          />

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <div className="container dashboard-container">

                  <div className='register-users'>
                    <h1>Usuários Cadastrados</h1>
                  </div>

                  <div className='smallbutton'>
                    <button onClick={logout}>
                      X
                    </button>
                  </div>

                  <ul>
                    {paginatedUsers.map(user => (
                      <li key={user.id} className="user-card">
                        <span><strong>ID:</strong> {user.id}</span>
                        <span><strong>Nome:</strong> {user.name}</span>
                        <span><strong>Email:</strong> {user.email}</span>
                        <span><strong>Telefone:</strong> {user.phone}</span>
                      </li>

                    ))}
                  </ul>

                  {/* PAGINAÇÃO */}
                  <div className="pagination">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                      ←
                    </button>

                    <span>
                      Página {currentPage} de {totalPages}
                    </span>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                      →
                    </button>
                  </div>

                </div>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
