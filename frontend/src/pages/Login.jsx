import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from "../api";
import * as jwtDecode from 'jwt-decode'; // <-- import sebagai object
import loginImage from '../assets/login.png';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await api.post('/api/auth/login', { email, password });
      const { token } = res.data;

      if (!token) {
        setErrorMessage('Token tidak diterima. Login gagal.');
        return;
      }

      const user = jwtDecode.default(token); // <-- pakai .default
      if (!user.role) {
        setErrorMessage('Role user tidak ditemukan. Login gagal.');
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      switch (user.role) {
        case 'ADMIN':
          navigate('/admin/dashboard');
          break;
        case 'SEKRETARIS':
          navigate('/sekretaris/dashboard');
          break;
        case 'BENDAHARA':
          navigate('/bendahara/dashboard');
          break;
        default:
          navigate('/');
          break;
      }
    } catch (error) {
      console.error('Login Error:', error);
      setErrorMessage(
        error.response?.data?.error || 'Login gagal. Periksa email dan password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 sm:px-6 lg:px-8">
      <div className="bg-[#0e1b25] grid grid-cols-1 md:grid-cols-2 max-w-5xl w-full rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 sm:p-10 text-white flex flex-col justify-center">
          <div className="mb-6 text-center">
            <h1 className="text-lg sm:text-xl font-bold text-yellow-400">
              GSPDI FILADELFIA SURO
            </h1>
            <h2 className="text-xl sm:text-2xl font-bold mt-2">
              Login Admin
            </h2>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col items-center gap-5 w-full">
            {errorMessage && (
              <div className="text-red-400 text-sm text-center">{errorMessage}</div>
            )}

            <div className="w-full max-w-md">
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Masukan email anda"
                className="w-full px-4 py-2 rounded-xl border border-gray-600 bg-[#162632] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="w-full max-w-md">
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                placeholder="Masukan password anda"
                className="w-full px-4 py-2 rounded-xl border border-gray-600 bg-[#162632] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full max-w-md bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-xl font-semibold transition duration-200 shadow-md disabled:opacity-60"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>

        <div className="hidden md:block">
          <img src={loginImage} alt="Login" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
