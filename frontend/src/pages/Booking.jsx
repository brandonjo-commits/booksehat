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
