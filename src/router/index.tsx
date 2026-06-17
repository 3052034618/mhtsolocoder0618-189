import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/Layout/Navbar'
import { Footer } from '@/components/Layout/Footer'
import { ProtectedRoute } from '@/components/Layout/ProtectedRoute'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Profile from '@/pages/Profile'
import EditProfile from '@/pages/EditProfile'
import VerifyCenter from '@/pages/VerifyCenter'
import Search from '@/pages/Search'
import ListingDetail from '@/pages/ListingDetail'
import CreateListing from '@/pages/CreateListing'
import ManageListings from '@/pages/ManageListings'
import Bookings from '@/pages/Bookings'
import BookingRequests from '@/pages/BookingRequests'
import Messages from '@/pages/Messages'
import UserReviews from '@/pages/UserReviews'
import PointsMall from '@/pages/PointsMall'
import Forum from '@/pages/Forum'
import PostDetail from '@/pages/PostDetail'
import CreatePost from '@/pages/CreatePost'

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
    </div>
  )
}

export default function AppRouter() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/search"
        element={
          <MainLayout>
            <Search />
          </MainLayout>
        }
      />

      <Route
        path="/listings/:id"
        element={
          <MainLayout>
            <ListingDetail />
          </MainLayout>
        }
      />

      <Route
        path="/publish"
        element={
          <MainLayout>
            <ProtectedRoute>
              <CreateListing />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/manage-listings"
        element={
          <MainLayout>
            <ProtectedRoute>
              <ManageListings />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/bookings"
        element={
          <MainLayout>
            <ProtectedRoute>
              <Bookings />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/booking-requests"
        element={
          <MainLayout>
            <ProtectedRoute>
              <BookingRequests />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/forum"
        element={
          <MainLayout>
            <Forum />
          </MainLayout>
        }
      />

      <Route
        path="/forum/:id"
        element={
          <MainLayout>
            <PostDetail />
          </MainLayout>
        }
      />

      <Route
        path="/forum/create"
        element={
          <MainLayout>
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/messages"
        element={
          <MainLayout>
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/reviews"
        element={
          <MainLayout>
            <ProtectedRoute>
              <UserReviews />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/points"
        element={
          <MainLayout>
            <ProtectedRoute>
              <PointsMall />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/profile"
        element={
          <MainLayout>
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/edit-profile"
        element={
          <MainLayout>
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/verify"
        element={
          <MainLayout>
            <ProtectedRoute>
              <VerifyCenter />
            </ProtectedRoute>
          </MainLayout>
        }
      />

      <Route
        path="/login"
        element={
          <AuthLayout>
            <Login />
          </AuthLayout>
        }
      />

      <Route
        path="/register"
        element={
          <AuthLayout>
            <Register />
          </AuthLayout>
        }
      />

      <Route
        path="*"
        element={
          <MainLayout>
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">404</h1>
                <p className="mt-2 text-gray-500">页面未找到</p>
              </div>
            </div>
          </MainLayout>
        }
      />
    </Routes>
  )
}
