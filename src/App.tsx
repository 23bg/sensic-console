import AppRouter from './routes/app-routes'

export default function App() {
  // Accessing environment variable (must start with REACT_APP_)
  console.log(import.meta.env.VITE_API_URL)

  return (
    <AppRouter />
  )
}


