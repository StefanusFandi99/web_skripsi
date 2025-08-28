import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import DashboardAdmin from '../pages/DashboardAdmin';
import DashboardSekretaris from '../pages/DashboardSekretaris';
import DashboardBendahara from '../pages/DashboardBendahara';
import TambahJadwalIbadah from '../sekretaris/CreateJadwal';
import ListJadwalIbadah from '../sekretaris/ListJadwal';
import EditJadwal from '../sekretaris/EditJadwal';
import TambahRenungan from '../sekretaris/CreateRenungan';
import ListRenungan from '../sekretaris/ListRenungan';
import EditRenungan from '../sekretaris/EditRenungan';
import TambahDataJemaat from '../sekretaris/CreateJemaat';
import ListDataJemaat from '../sekretaris/ListJemaat';
import EditJemaat from '../sekretaris/EditJemaat';
import CreateIncome from '../bendahara/CreateIncome';
import KeuanganTabs from '../bendahara/KeuanganTabs';
import EditTransaksi from '../bendahara/EditTransaksi';
import CetakLaporan from '../bendahara/CetakLaporan';
import Homepage from '../pages/Homepage';
import Sejarah from '../pages/Sejarah';
import Renungan from '../pages/Renungan';
import JadwalIbadah from '../pages/JadwalIbadah';
import Kontak from '../pages/Kontak';
import DetailJadwal from '../pages/DetailJadwal';
import DetailRenungan from '../pages/DetailRenungan';
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/" element={<Homepage />} />

      {/* Non-Protected Routes */}
      <Route path="/sejarah" element={<Sejarah />} />
      <Route path="/renungan" element={<Renungan />} />
      <Route path="/jadwal ibadah" element={<JadwalIbadah />} />
      <Route path="/kontak" element={<Kontak />} />
      <Route path="/renungan/:id" element={<DetailRenungan />} />
      <Route path="/jadwal/:id" element={<DetailJadwal />} />
    
      {/* Protected Routes */}
      <Route path="/admin/dashboard" element={<DashboardAdmin />} />
      <Route path="/sekretaris/dashboard" element={<DashboardSekretaris />} />
      <Route path="/bendahara/dashboard" element={<DashboardBendahara />} />
      <Route path="/login" element={<Login />} />

      {/* Dropdown Routes */}
      <Route path="/jadwal/tambah" element={<TambahJadwalIbadah />} />
      <Route path="/jadwal/list" element={<ListJadwalIbadah />} />
      <Route path="/jadwal/edit/:id" element={<EditJadwal />} />
      <Route path="/renungan/tambah" element={<TambahRenungan />} />
      <Route path="/renungan/list" element={<ListRenungan />} />
      <Route path="/renungan/edit/:id" element={<EditRenungan />} />
      <Route path="/jemaat/tambah" element={<TambahDataJemaat />} />
      <Route path="/jemaat/list" element={<ListDataJemaat />} />
      <Route path="/jemaat/edit/:id" element={<EditJemaat />} />

      {/* Bendahara Routes */}
      <Route path="/bendahara/tambah-pemasukan-pengeluaran" element={<CreateIncome />} />
      <Route path="/bendahara/riwayat-keuangan" element={<KeuanganTabs />} />
      <Route path="/bendahara/edit-transaksi/:id" element={<EditTransaksi />} />
      <Route path="/bendahara/cetak-laporan" element={<CetakLaporan />} />

      {/* Redirect for undefined routes */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;