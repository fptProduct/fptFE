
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
import ProductsPage from './pages/ProductsPage'
import PaymentPage from './pages/PaymentPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path={RouteNames.Home} element={<HomePage />} />
        <Route path={RouteNames.Products} element={<ProductsPage />} />
        <Route path={RouteNames.ProductDetail} element={<ProductDetailPage />} />
        <Route path={RouteNames.ComboDetail} element={<ComboDetailPage />} />
        <Route path={RouteNames.PrayerArticles} element={<PrayerArticlesPage />} />
        <Route path={RouteNames.Login} element={<LoginForm />} />
        <Route path={RouteNames.Signup} element={<SignUpForm />} />
        <Route path={RouteNames.Payment} element={<PaymentPage />} />
        <Route path={RouteNames.PaymentSuccess} element={<PaymentSuccessPage />} />

      </Routes>
    </MainLayout>
  )
}

export default App
