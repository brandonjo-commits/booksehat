# BookSehat Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lengkapi frontend React + Vite dengan Tailwind CSS, halaman Login/Register/Dashboard/Booking yang terhubung ke API backend, dan protected routes.

**Architecture:** Skeleton frontend sudah ada — semua file halaman dioverwrite dengan implementasi lengkap. Auth state via `localStorage` (key: `token`). `ProtectedRoute` cek token saat navigasi. Semua API call via axios ke path relatif `/api/...`.

**Tech Stack:** React 18, Vite 4, Tailwind CSS 3, React Router v6, Axios

---

## File Map

| File | Action | Keterangan |
|------|--------|------------|
| `frontend/package.json` | Modify | Tambah tailwindcss, postcss, autoprefixer ke devDependencies |
| `frontend/tailwind.config.js` | Create | Content paths untuk tree-shaking |
| `frontend/postcss.config.js` | Create | Tailwind + autoprefixer plugins |
| `frontend/src/index.css` | Modify | Ganti isi dengan @tailwind directives |
| `frontend/src/App.jsx` | Modify | Tambah ProtectedRoute, tambah route /login |
| `frontend/src/components/ProtectedRoute.jsx` | Create | Cek token localStorage, redirect ke / jika tidak ada |
| `frontend/src/pages/Login.jsx` | Modify | Implementasi lengkap dengan Tailwind + API |
| `frontend/src/pages/Register.jsx` | Modify | Implementasi lengkap dengan Tailwind + API |
| `frontend/src/pages/Dashboard.jsx` | Modify | Implementasi lengkap dengan tabel booking + API |
| `frontend/src/pages/Booking.jsx` | Modify | Implementasi lengkap dengan upload + booking API |

---

## Task 1: Setup Tailwind CSS

**Files:**
- Modify: `frontend/package.json`
- Create: `frontend/tailwind.config.js`
- Create: `frontend/postcss.config.js`
- Modify: `frontend/src/index.css`

- [ ] **Step 1: Update package.json — tambah Tailwind devDependencies**

Ganti isi `frontend/package.json`:

```json
{
  "name": "booksehat-frontend",
  "version": "1.0.0",
  "description": "BookSehat frontend application",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.11.0",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.9",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24"
  }
}
```

- [ ] **Step 2: Buat tailwind.config.js**

Buat `frontend/tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

- [ ] **Step 3: Buat postcss.config.js**

Buat `frontend/postcss.config.js`:

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 4: Update index.css dengan Tailwind directives**

Ganti seluruh isi `frontend/src/index.css` dengan:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 5: Install dependencies**

```bash
cd frontend && npm install
```

Expected: tailwindcss, postcss, autoprefixer terinstall tanpa error.

---

## Task 2: ProtectedRoute + Update App.jsx

**Files:**
- Create: `frontend/src/components/ProtectedRoute.jsx`
- Modify: `frontend/src/App.jsx`

- [ ] **Step 1: Buat ProtectedRoute.jsx**

Buat `frontend/src/components/ProtectedRoute.jsx`:

```jsx
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
```

- [ ] **Step 2: Update App.jsx dengan protected routes**

Ganti seluruh isi `frontend/src/App.jsx`:

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/booking" element={
          <ProtectedRoute><Booking /></ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
```

---

## Task 3: Implementasi Login.jsx

**Files:**
- Modify: `frontend/src/pages/Login.jsx`

- [ ] **Step 1: Ganti Login.jsx dengan implementasi lengkap**

Ganti seluruh isi `frontend/src/pages/Login.jsx`:

```jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal. Periksa email dan password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-green-700 mb-2 text-center">BookSehat</h1>
        <h2 className="text-xl font-semibold text-gray-700 mb-6 text-center">Masuk ke Akun Anda</h2>
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded mb-4 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="nama@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          Belum punya akun?{' '}
          <Link to="/register" className="text-green-600 hover:underline font-medium">Daftar</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
```

---

## Task 4: Implementasi Register.jsx

**Files:**
- Modify: `frontend/src/pages/Register.jsx`

- [ ] **Step 1: Ganti Register.jsx dengan implementasi lengkap**

Ganti seluruh isi `frontend/src/pages/Register.jsx`:

```jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    nik: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await axios.post('/api/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Nama Lengkap', type: 'text', placeholder: 'John Doe' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'nama@email.com' },
    { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
    { name: 'phone', label: 'No. HP', type: 'tel', placeholder: '08123456789' },
    { name: 'nik', label: 'NIK', type: 'text', placeholder: '16 digit NIK' },
  ];

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-green-700 mb-2 text-center">BookSehat</h1>
        <h2 className="text-xl font-semibold text-gray-700 mb-6 text-center">Buat Akun Baru</h2>
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded mb-4 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(({ name, label, type, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor={name}>
                {label}
              </label>
              <input
                type={type}
                id={name}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder={placeholder}
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-500">
          Sudah punya akun?{' '}
          <Link to="/" className="text-green-600 hover:underline font-medium">Masuk</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
```

---

## Task 5: Implementasi Dashboard.jsx

**Files:**
- Modify: `frontend/src/pages/Dashboard.jsx`

- [ ] **Step 1: Ganti Dashboard.jsx dengan implementasi lengkap**

Ganti seluruh isi `frontend/src/pages/Dashboard.jsx`:

```jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const statusColor = (status) => {
  const map = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };
  return map[status] || 'bg-gray-100 text-gray-600';
};

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/bookings', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(res.data);
      } catch (err) {
        setError('Gagal memuat booking. Coba refresh halaman.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-green-50">
      <nav className="bg-green-600 text-white px-6 py-4 flex items-center justify-between shadow">
        <h1 className="text-xl font-bold">BookSehat</h1>
        <button
          onClick={handleLogout}
          className="bg-white text-green-600 font-semibold px-4 py-1.5 rounded-lg hover:bg-green-50 transition-colors text-sm"
        >
          Logout
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Booking Saya</h2>
          <button
            onClick={() => navigate('/booking')}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            + Buat Booking Baru
          </button>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded mb-4">{error}</div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">
            <p className="text-lg">Belum ada booking.</p>
            <p className="text-sm mt-1">Klik "Buat Booking Baru" untuk membuat janji temu.</p>
          </div>
        )}

        {!loading && bookings.length > 0 && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-green-50 text-green-800 uppercase text-xs">
                <tr>
                  {['Tanggal', 'Poli', 'Dokter', 'Keluhan', 'Status'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      {new Date(b.booking_date).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-4 py-3">{b.poli}</td>
                    <td className="px-4 py-3">{b.doctor_name}</td>
                    <td className="px-4 py-3 max-w-xs truncate">{b.complaint}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(b.status)}`}>
                        {b.status || 'pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
```

---

## Task 6: Implementasi Booking.jsx

**Files:**
- Modify: `frontend/src/pages/Booking.jsx`

- [ ] **Step 1: Ganti Booking.jsx dengan implementasi lengkap**

Ganti seluruh isi `frontend/src/pages/Booking.jsx`:

```jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const POLI_OPTIONS = ['Umum', 'Gigi', 'Anak', 'Kandungan', 'Mata'];

const Booking = () => {
  const [form, setForm] = useState({
    booking_date: '',
    poli: '',
    doctor_name: '',
    complaint: '',
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Harap upload dokumen KTP atau BPJS.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const token = localStorage.getItem('token');

      // Step 1: upload dokumen
      const formData = new FormData();
      formData.append('document', file);
      const uploadRes = await axios.post('/api/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      const document_url = uploadRes.data.url;

      // Step 2: buat booking dengan document_url
      await axios.post(
        '/api/bookings',
        { ...form, document_url },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat booking. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
      <nav className="bg-green-600 text-white px-6 py-4 shadow">
        <h1 className="text-xl font-bold">BookSehat</h1>
      </nav>
      <div className="max-w-lg mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Buat Booking Baru</h2>
        <div className="bg-white rounded-lg shadow-md p-6">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded mb-4 text-sm">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
              <input
                type="date"
                name="booking_date"
                value={form.booking_date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Poli</label>
              <select
                name="poli"
                value={form.poli}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
              >
                <option value="">-- Pilih Poli --</option>
                {POLI_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dokter</label>
              <input
                type="text"
                name="doctor_name"
                value={form.doctor_name}
                onChange={handleChange}
                required
                placeholder="Nama dokter yang dituju"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Keluhan</label>
              <textarea
                name="complaint"
                value={form.complaint}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Jelaskan keluhan Anda..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dokumen (KTP / BPJS)
              </label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setFile(e.target.files[0])}
                required
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-50 file:text-green-700 file:font-medium hover:file:bg-green-100"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                {loading ? 'Memproses...' : 'Submit Booking'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
```

---

## Verifikasi Akhir

- [ ] Jalankan `cd frontend && npm run dev`
- [ ] Buka `http://localhost:5173` — halaman Login muncul dengan background hijau
- [ ] Akses langsung `/dashboard` → redirect ke `/` (ProtectedRoute bekerja)
- [ ] Login dengan akun valid → redirect ke `/dashboard`
- [ ] Dashboard tampilkan tabel atau pesan "Belum ada booking"
- [ ] Klik "Buat Booking Baru" → form Booking muncul dengan semua field
- [ ] Logout → redirect ke `/`
