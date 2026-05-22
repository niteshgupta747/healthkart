import React, { useState, useEffect, useCallback, useRef } from 'react'
import Nav from './component/nav'
import Hero from './component/Hero'
import AppointmentForm from './component/AppointmentForm'
import DoctorCards from './component/doctorcards'
import Footer from './footer'
import AuthForm from './component/AuthForm'
import AdminLogin from './component/AdminLogin'
import AdminDashboard from './component/AdminDashboard'
import DoctorLogin from './component/DoctorLogin'
import DoctorDashboard from './component/DoctorDashboard'
import Profile from './component/profile'
const INACTIVITY_TIMEOUT_MS = 3 * 60 * 1000
const LAST_ACTIVE_KEY = 'lastActiveAt'
const App = () => {
  const [page, setPage] = useState('home')
  const [scrollToDoctors, setScrollToDoctors] = useState(false)
  const [user, setUser] = useState(null)
  const [adminUser, setAdminUser] = useState(null)
  const [doctorUser, setDoctorUser] = useState(null)
  const [postLoginTarget, setPostLoginTarget] = useState(null)
  const [postLoginPayload, setPostLoginPayload] = useState(null)
  const [appointmentContext, setAppointmentContext] = useState({ doctor: '', department: '' })
  const [autoLogoutMessage, setAutoLogoutMessage] = useState('')
  const inactivityTimerRef = useRef(null)

  const clearLastActive = useCallback(() => {
    localStorage.removeItem(LAST_ACTIVE_KEY)
  }, [])

  const updateLastActive = useCallback(() => {
    localStorage.setItem(LAST_ACTIVE_KEY, Date.now().toString())
  }, [])

  const logoutAll = useCallback((message = '') => {
    setUser(null)
    setAdminUser(null)
    setDoctorUser(null)
    setPostLoginTarget(null)
    setPostLoginPayload(null)
    localStorage.removeItem('user')
    localStorage.removeItem('adminUser')
    localStorage.removeItem('doctorUser')
    clearLastActive()
    setAutoLogoutMessage(message)
    setPage('login')
  }, [clearLastActive])

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current)
    }
    inactivityTimerRef.current = setTimeout(() => {
      logoutAll('Logged out due to 3 minutes of inactivity. Please log in again.')
    }, INACTIVITY_TIMEOUT_MS)
  }, [logoutAll])

  const isSessionExpired = useCallback(() => {
    const lastActive = Number(localStorage.getItem(LAST_ACTIVE_KEY))
    return !lastActive || Date.now() - lastActive > INACTIVITY_TIMEOUT_MS
  }, [])

  useEffect(() => {
    const lastActive = Number(localStorage.getItem(LAST_ACTIVE_KEY))
    const savedUser = localStorage.getItem('user')
    const savedAdmin = localStorage.getItem('adminUser')
    const savedDoctor = localStorage.getItem('doctorUser')

    if (lastActive && Date.now() - lastActive > INACTIVITY_TIMEOUT_MS) {
      logoutAll()
      return
    }

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setPage('home')
        updateLastActive()
      } catch (e) {
        console.error('Error restoring user from localStorage:', e)
        localStorage.removeItem('user')
      }
    } else if (savedAdmin) {
      try {
        setAdminUser(JSON.parse(savedAdmin))
        setPage('admin-dashboard')
        updateLastActive()
      } catch (e) {
        console.error('Error restoring admin from localStorage:', e)
        localStorage.removeItem('adminUser')
      }
    } else if (savedDoctor) {
      try {
        setDoctorUser(JSON.parse(savedDoctor))
        setPage('doctor-dashboard')
        updateLastActive()
      } catch (e) {
        console.error('Error restoring doctor from localStorage:', e)
        localStorage.removeItem('doctorUser')
      }
    }
  }, [logoutAll, updateLastActive])

  const handleNavigate = useCallback((target, payload = {}) => {
    if (target === 'doctors') {
      if (page !== 'home') {
        setPage('home')
        setScrollToDoctors(true)
      } else {
        const section = document.getElementById('doctors')
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' })
        }
      }
      return
    }

    if (target === 'appointment') {
      if (payload.doctor || payload.department) {
        setAppointmentContext({
          doctor: payload.doctor || '',
          department: payload.department || '',
        })
      } else {
        setAppointmentContext({ doctor: '', department: '' })
      }

      if (!user) {
        setPostLoginTarget('appointment')
        setPostLoginPayload(payload)
        setPage('login')
        return
      }
    }

    if (user || adminUser || doctorUser) {
      updateLastActive()
      resetInactivityTimer()
    }

    if (['login', 'signup', 'admin-login', 'doctor-login'].includes(target) && page !== 'appointment') {
      setPostLoginTarget(null)
      setPostLoginPayload(null)
      setAutoLogoutMessage('')
    }

    if (target === 'logout') {
      setUser(null)
      localStorage.removeItem('user')
      localStorage.removeItem('adminUser')
      localStorage.removeItem('doctorUser')
      setPage('login')
      return
    }

    if (target === 'admin-logout') {
      setAdminUser(null)
      localStorage.removeItem('user')
      localStorage.removeItem('adminUser')
      localStorage.removeItem('doctorUser')
      setPage('login')
      return
    }

    if (target === 'doctor-logout') {
      setDoctorUser(null)
      localStorage.removeItem('user')
      localStorage.removeItem('adminUser')
      localStorage.removeItem('doctorUser')
      setPage('login')
      return
    }

    setPage(target)
  }, [page, user, adminUser, doctorUser, resetInactivityTimer, updateLastActive])

  useEffect(() => {
    if (user || adminUser || doctorUser) {
      resetInactivityTimer()
      const activityEvents = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart']

      const handleActivity = () => {
        if (isSessionExpired()) {
          logoutAll('Logged out due to 3 minutes of inactivity. Please log in again.')
          return
        }
        updateLastActive()
        resetInactivityTimer()
      }

      activityEvents.forEach((event) => window.addEventListener(event, handleActivity))

      return () => {
        activityEvents.forEach((event) => window.removeEventListener(event, handleActivity))
        if (inactivityTimerRef.current) {
          clearTimeout(inactivityTimerRef.current)
          inactivityTimerRef.current = null
        }
      }
    }
    return undefined
  }, [user, adminUser, doctorUser, isSessionExpired, logoutAll, resetInactivityTimer, updateLastActive])

  useEffect(() => {
    if (page === 'home' && scrollToDoctors) {
      const section = document.getElementById('doctors')
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' })
      }
      setScrollToDoctors(false)
    }
  }, [page, scrollToDoctors])

  const handleAuthSuccess = useCallback((authenticatedUser) => {
    setUser(authenticatedUser)
    localStorage.setItem('user', JSON.stringify(authenticatedUser))
    localStorage.removeItem('adminUser')
    localStorage.removeItem('doctorUser')
    setAdminUser(null)
    setDoctorUser(null)
    setAutoLogoutMessage('')
    updateLastActive()
    if (postLoginTarget) {
      if (postLoginTarget === 'appointment') {
        setAppointmentContext({
          doctor: postLoginPayload?.doctor || appointmentContext.doctor || '',
          department: postLoginPayload?.department || appointmentContext.department || '',
        })
      }
      setPage(postLoginTarget)
      setPostLoginTarget(null)
      setPostLoginPayload(null)
      resetInactivityTimer()
      return
    }
    setPage('profile')
    resetInactivityTimer()
  }, [postLoginTarget, postLoginPayload, appointmentContext, resetInactivityTimer, updateLastActive])

  const handleAdminAuth = useCallback((admin) => {
    setAdminUser(admin)
    localStorage.setItem('adminUser', JSON.stringify(admin))
    localStorage.removeItem('user')
    localStorage.removeItem('doctorUser')
    setUser(null)
    setDoctorUser(null)
    setAutoLogoutMessage('')
    updateLastActive()
    resetInactivityTimer()
    setPage('admin-dashboard')
  }, [resetInactivityTimer, updateLastActive])

  const handleDoctorAuth = useCallback((doctor) => {
    setDoctorUser(doctor)
    localStorage.setItem('doctorUser', JSON.stringify(doctor))
    localStorage.removeItem('user')
    localStorage.removeItem('adminUser')
    setUser(null)
    setAdminUser(null)
    setAutoLogoutMessage('')
    updateLastActive()
    resetInactivityTimer()
    setPage('doctor-dashboard')
  }, [resetInactivityTimer, updateLastActive])

  const isAuthPage = page === 'login' || page === 'signup'

  return (
    <div>
      {autoLogoutMessage && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-800 shadow-sm">
            {autoLogoutMessage}
          </div>
        </div>
      )}
      <Nav onNavigate={handleNavigate} user={user} admin={adminUser} doctor={doctorUser} page={page} />
      {page === 'home' ? (
        <>
          <Hero onBook={() => handleNavigate('appointment')} />
          <DoctorCards onNavigate={handleNavigate} />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold mb-4" >
              About Our System
            </h2>
            <h1 className="text-2xl font-semibold mb-3 ">HealthKart - Your Trusted Healthcare Management System</h1>
            <p className="text-gray-600 text-lg">
              HealthKart is a comprehensive healthcare management system designed to streamline patient care and hospital operations. Our platform allows patients to easily book appointments with top doctors, manage their health records, and access quality healthcare services all in one place. With a user-friendly interface and robust features, HealthKart empowers patients to take control of their health while providing hospitals with efficient tools for scheduling, patient management, and administrative tasks.
            </p>
            <p className="text-gray-600 text-lg"></p>
          </main>
          <Footer />
        </>
      ) : page === 'appointment' ? (
        user ? (
          <AppointmentForm
            user={user}
            selectedDoctor={appointmentContext.doctor}
            selectedDepartment={appointmentContext.department}
            onBack={() => {
              setAppointmentContext({ doctor: '', department: '' })
              setPage('home')
            }}
          />
        ) : (
          <AuthForm mode="login" onNavigate={setPage} onAuthSuccess={handleAuthSuccess} />
        )
      ) : page === 'admin-login' ? (
        <AdminLogin onNavigate={setPage} onAdminAuth={handleAdminAuth} />
      ) : page === 'admin-dashboard' ? (
        <AdminDashboard admin={adminUser} onLogout={() => handleNavigate('admin-logout')} />
      ) : page === 'doctor-login' ? (
        <DoctorLogin onNavigate={setPage} onLogin={handleDoctorAuth} />
      ) : page === 'doctor-dashboard' ? (
        <DoctorDashboard doctor={doctorUser} onLogout={() => handleNavigate('doctor-logout')} />
      ) : page === 'profile' ? (
        user ? (
          <Profile user={user} onBack={() => setPage('home')} />
        ) : (
          <AuthForm mode="login" onNavigate={setPage} onAuthSuccess={handleAuthSuccess} />
        )
      ) : isAuthPage ? (
        <AuthForm mode={page} onNavigate={setPage} onAuthSuccess={handleAuthSuccess} />
      ) : (
        <AuthForm mode="login" onNavigate={setPage} onAuthSuccess={handleAuthSuccess} />
      )}
    </div>
  )
}

export default React.memo(App)