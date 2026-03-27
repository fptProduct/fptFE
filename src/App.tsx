
import './App.css'
import { Routes, Route } from 'react-router-dom'
import { RouteNames } from './services/app/route-names'
import { MainLayout } from './Components/Common/MainLayout'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ComboDetailPage } from './pages/ComboDetailPage'
import { PrayerArticlesPage } from './pages/PrayerArticlesPage'
import { LoginForm } from './Components/Auth/LoginForm'
import { SignUpForm } from './Components/Auth/SignUpForm'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path={RouteNames.Home} element={<HomePage />} />
        <Route path={RouteNames.ProductDetail} element={<ProductDetailPage />} />
        <Route path={RouteNames.ComboDetail} element={<ComboDetailPage />} />
        <Route path={RouteNames.PrayerArticles} element={<PrayerArticlesPage />} />
        <Route path={RouteNames.Login} element={<LoginForm />} />
        <Route path={RouteNames.Signup} element={<SignUpForm />} />
      </Routes>
    </MainLayout>
  )
}

export default App
