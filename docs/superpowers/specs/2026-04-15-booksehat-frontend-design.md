# BookSehat Frontend Design

**Date:** 2026-04-15  
**Scope:** React + Vite + Tailwind CSS frontend untuk aplikasi booking kesehatan

---

## Arsitektur

- **Framework:** React 18 + Vite 4
- **Routing:** React Router v6
- **Styling:** Tailwind CSS (tema hijau, clean & profesional)
- **HTTP:** Axios, semua call ke path relatif `/api/...`
- **Auth state:** JWT token di `localStorage` key `token` — tidak ada global context
- **Dev proxy:** `/api` → `http://localhost:5000` via `vite.config.js`

---

## File Structure

```
frontend/
├── index.html
├── vite.config.js          # proxy /api → localhost:5000
├── tailwind.config.js
├── postcss.config.js
├── package.json            # react, react-dom, react-router-dom, axios, tailwind, etc.
└── src/
    ├── main.jsx
    ├── App.jsx             # routes + ProtectedRoute wrapper
    ├── index.css           # @tailwind directives
    ├── components/
    │   └── ProtectedRoute.jsx
    └── pages/
        ├── Login.jsx
        ├── Register.jsx
        ├── Dashboard.jsx
        └── Booking.jsx
```

---

## Auth Flow

- Login sukses → simpan token ke `localStorage.setItem('token', ...)`
- Logout → `localStorage.removeItem('token')` → redirect `/`
- `ProtectedRoute`: baca `localStorage.getItem('token')` — jika null/undefined, redirect ke `/`
- Header auth: `Authorization: Bearer <token>` ditambahkan manual di tiap request yang butuh auth

---

## Halaman

### Login (`/`)
- Form: email + password
- `POST /api/auth/login` → simpan token → redirect `/dashboard`
- Loading: tombol disabled + teks "Memproses..."
- Error: pesan merah di atas form

### Register (`/register`)
- Form: nama, email, password, phone, NIK (semua required)
- `POST /api/auth/register` → redirect `/login` (tidak auto-login)
- Error dari API ditampilkan di form

### Dashboard (`/dashboard`) — Protected
- `GET /api/bookings` dengan header Authorization saat mount
- Tabel booking: kolom Tanggal, Poli, Dokter, Keluhan, Status
- Loading spinner saat fetch
- Pesan "Belum ada booking" jika array kosong
- Tombol "Buat Booking Baru" → navigate `/booking`
- Tombol "Logout" (pojok kanan atas navbar) → hapus token, redirect `/`

### Booking (`/booking`) — Protected
- Upload file (KTP/BPJS) + form booking disubmit bersamaan
- Alur submit: upload file → `POST /api/upload` → dapat `document_url` → `POST /api/bookings` dengan `document_url`
- Field: Tanggal (date input), Poli (select: Umum/Gigi/Anak/Kandungan/Mata), Dokter (text), Keluhan (textarea), File dokumen (file input)
- Loading state selama proses, error jika upload atau submit gagal
- Setelah berhasil → redirect `/dashboard`

---

## Tema Tailwind

| Elemen | Kelas |
|--------|-------|
| Primary button | `bg-green-600 hover:bg-green-700 text-white` |
| Background halaman | `bg-green-50 min-h-screen` |
| Card/form wrapper | `bg-white rounded-lg shadow-md` |
| Teks sekunder | `text-gray-500` |
| Error message | `text-red-600 bg-red-50` |

---

## Dependencies

```json
{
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

---

## Out of Scope

- React Context / global state management
- Axios interceptors
- Refresh token / token expiry handling
- Unit tests
