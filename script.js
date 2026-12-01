// ======================================================================
// UTILITAS GLOBAL: ID, tanggal, format uang, peran, batas lampiran
// ======================================================================
// [Global] Kunci localStorage untuk database dan sesi login
const DB_KEY = 'gudangkita_db_v1';
const SESSION_KEY = 'gudangkita_session_v1';

// [Global] ID unik pendek untuk record baru
let uidSeq = 0;
function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + (uidSeq++).toString(36) + Math.random().toString(36).slice(2, 6);
}

// [Global] Tanggal hari ini (YYYY-MM-DD, zona waktu lokal)
function todayStr() { return localDateStr(new Date()); }

// [Global] Ubah Date menjadi YYYY-MM-DD (zona waktu lokal)
function localDateStr(d) {
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// [Global] Tanggal n hari lalu
function daysAgoStr(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return localDateStr(d);
}

// [Global] Format tanggal tampilan (dd MMM yyyy)
function fmtDate(d) {
    if (!d) return '-';
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

// [Global] Format tanggal + jam tampilan
function fmtDateTime(d) {
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// [Global] Format angka menjadi Rp
function fmtRupiah(n) {
    n = Number(n) || 0;
    return 'Rp ' + n.toLocaleString('id-ID');
}

// [Global] Escape teks sebelum disisipkan ke HTML
function escapeHtml(str) {
    if (str === undefined || str === null) return '';
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// [Global] Daftar peran untuk pengecekan akses (semua peran / admin & manajemen)
const ROLE_ALL = ['staff', 'admin', 'manajemen'];
const ROLE_ADM = ['admin', 'manajemen'];

// [Pengajuan Pembelian › Lampiran] Tipe file, ukuran maksimal, dan jumlah maksimal lampiran
const ATTACHMENT_ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'];
const ATTACHMENT_MAX_SIZE = 3 * 1024 * 1024;
const ATTACHMENT_MAX_COUNT = 5;

// [Pengajuan Pembelian › Detail lampiran] Format ukuran file (KB/MB)
function fmtFileSize(bytes) {
    if (!bytes) return '0 KB';
    const kb = bytes / 1024;
    return kb < 1024 ? `${kb.toFixed(0)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

// [Pengajuan Pembelian › Lampiran & Detail] Cek apakah tipe MIME berupa gambar (pratinjau)
function isImageAttachment(type) { return type && type.startsWith('image/'); }

// ======================================================================
// DATA AWAL BARANG
// ======================================================================
// [Data Awal] Versi daftar barang bawaan; dinaikkan agar daftar barang diimpor ulang
const ITEMS_DATA_VERSION = 2;
// [Data Awal] Daftar barang bawaan hasil import
const IMPORTED_ITEMS = [
            { id: 'AK0001', name: 'AIR STAPPLER U', category: 'Alat Kerja', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0002', name: 'BRAD NAILER I', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0003', name: 'DONGCHENG BATRE', category: 'Alat Kerja', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0004', name: 'CHARGER DONGCHENG', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0005', name: 'BATRE DONGCHENG', category: 'Alat Kerja', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0006', name: 'BOR BATRE', category: 'Alat Kerja', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0007', name: 'CHARGER BOR BATRE', category: 'Alat Kerja', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0008', name: 'BATRE BOR', category: 'Alat Kerja', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0009', name: 'MESIN COMPRESSOR', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0010', name: 'HOTGUN', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0011', name: 'JIGSAW', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0012', name: 'MESIN AMPLAS', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0013', name: 'BOR LISTRIK', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0014', name: 'MESIN LAS', category: 'Alat Kerja', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0015', name: 'ROUTER', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0016', name: 'MESIN POTONG MEJA 7\'', category: 'Alat Kerja', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0017', name: 'MESIN POTONG DUDUK 7\'', category: 'Alat Kerja', stock: 0, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'AK0018', name: 'MESIN POTONG MEJA 14\'', category: 'Alat Kerja', stock: 0, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00001', name: 'GERABAH MILL&BAY 60CM PUTIH COKELAT', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00002', name: 'GERABAH MILL&BAY 60CM PUTIH', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00003', name: 'GERABAH MILL&BAY 30CM MERAH BAMBU UKIR', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00004', name: 'GERABAH MILL&BAY 35CM MOTIF UKIR', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00005', name: 'GERABAH MILL&BAY 50CM PUTIH BOTOL', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00006', name: 'GERABAH MILL&BAY 40CM GRADASI MERAH KUNING', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00007', name: 'GERABAH MILL&BAY 40CM GRADASI HIJAU KUNING', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00008', name: 'GERABAH MILL&BAY 120CM COKELAT', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00009', name: 'PETI KAYU 31X23X15', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00010', name: 'PETI KAYU 50X38X30', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00011', name: 'PETI KAYU 46X32X25', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00012', name: 'PETI KAYU 60X40X35', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00013', name: 'LILIN 20CM ORIGINAL', category: 'Dekorasi', stock: 18, unit: 'pcs', location: 'Gudang Utama', rack: '1.18', minStock: 1 },
            { id: 'D00014', name: 'LILIN 28CM CREAM', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00015', name: 'LILIN 30CM RED', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00016', name: 'LILIN 28CM BLACK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00017', name: 'LILIN 15CM BLACK', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00018', name: 'LILIN 10CM GREY', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00019', name: 'LILIN 20CM ROSE', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00020', name: 'LILIN 20CM ORANGE', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00021', name: 'LILIN 20CM APPLE', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00022', name: 'LILIN 20CM GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00023', name: 'LILIN 4CM RED', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00024', name: 'LILIN 20CM RED', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00025', name: 'LILIN BATRE WHITE', category: 'Dekorasi', stock: 53, unit: 'pcs', location: 'Gudang Utama', rack: '1,7,18', minStock: 1 },
            { id: 'D00026', name: 'LILIN BATRE RED', category: 'Dekorasi', stock: 22, unit: 'pcs', location: 'Gudang Utama', rack: '1', minStock: 1 },
            { id: 'D00027', name: 'FRAME HOLDER 10X15 2FACE WHITE', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00028', name: 'FRAME HOLDER 10X15 2FACE BLACK', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00029', name: 'PHOTO FRAME 4R ROSE SILVER', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00030', name: 'PHOTO FRAME 4R ROSE GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00031', name: 'PHOTO FRAME 4R GREEN MATCHA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00032', name: 'PHOTO FRAME 4R SILVER', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00033', name: 'PHOTO FRAME 3R UKIR GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00034', name: 'PHOTO FRAME 10X10 KAIN UNGU', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00035', name: 'MINIATUR TOPENG 25CM SILVER', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00036', name: 'PHOTOBOOTH PROPS', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '2.26', minStock: 1 },
            { id: 'D00037', name: 'CUPCAKE STAND 3 TIERS DELICIA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00038', name: 'POT PAGAR DEKORASI 20X10X10 WHITE', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '2', minStock: 1 },
            { id: 'D00039', name: 'TOPLES KACA 20CM', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00040', name: 'ONE TWO CUPS 20CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00041', name: 'ONE TWO CUPS 15CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00042', name: 'ONE TWO CUPS 12CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00043', name: 'FISHBOWL DIA20CM T20CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00044', name: 'VAS KERAMIK 0104S', category: 'Dekorasi', stock: 15, unit: 'pcs', location: 'Gudang Utama', rack: '3,16,28', minStock: 1 },
            { id: 'D00045', name: 'CANDLE CASE', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00046', name: 'KACA SELONGSONG DIA8CM T9CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00047', name: 'VAS KACA BOWL DIA8CM T8CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00048', name: 'GELAS CARAFE T19CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00049', name: 'GELAS CARAFE T20CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3.16', minStock: 1 },
            { id: 'D00050', name: 'VAS VILJESTARK T17CM IKEA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '3', minStock: 1 },
            { id: 'D00051', name: 'MAINAN SPIRAL RAINBOW', category: 'Dekorasi', stock: 58, unit: 'pcs', location: 'Gudang Utama', rack: '4', minStock: 1 },
            { id: 'D00052', name: 'RUBIK', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '4', minStock: 1 },
            { id: 'D00053', name: 'PIRINGAN HITAM', category: 'Dekorasi', stock: 39, unit: 'pcs', location: 'Gudang Utama', rack: '5.36', minStock: 1 },
            { id: 'D00054', name: 'KASET', category: 'Dekorasi', stock: 37, unit: 'pcs', location: 'Gudang Utama', rack: '5', minStock: 1 },
            { id: 'D00055', name: 'VAS KERAMIK 011S', category: 'Dekorasi', stock: 45, unit: 'pcs', location: 'Gudang Utama', rack: '6,15,16,28', minStock: 1 },
            { id: 'D00056', name: 'TUSCANY GLASS', category: 'Dekorasi', stock: 17, unit: 'pcs', location: 'Gudang Utama', rack: '6,29,44', minStock: 1 },
            { id: 'D00057', name: 'BRANDY GLASS DIA13CM T18', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '6', minStock: 1 },
            { id: 'D00058', name: 'LENTERA PUTIH T20CM IKEA', category: 'Dekorasi', stock: 23, unit: 'pcs', location: 'Gudang Utama', rack: '7,10,14', minStock: 1 },
            { id: 'D00059', name: 'ARCOROC BOWLS BLACK DIA8CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00060', name: 'ARCOROC BOWLS BLACK DIA14CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00061', name: 'ARCOROC BOWLS BLACK DIA23CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00062', name: 'ARCOROC PLATE BLACK', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00063', name: 'BOTOL KACA COKELAT T19CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '8.22', minStock: 1 },
            { id: 'D00064', name: 'BOTOL KACA GEPENG COKELAT T19CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00065', name: 'CANGKIR VICENZA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00066', name: 'COLORADO GLASS', category: 'Dekorasi', stock: 30, unit: 'pcs', location: 'Gudang Utama', rack: '8,tba', minStock: 1 },
            { id: 'D00067', name: 'DRINKING JAR', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00068', name: 'GELAS ACAR', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '8.22', minStock: 1 },
            { id: 'D00069', name: 'CLEAR JAR', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00070', name: 'PURPLE SPECKLED GLASS', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00071', name: 'CHANDELIER CRYSTAL DIA6CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00072', name: 'BLUE POTTERY PLATE', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '8', minStock: 1 },
            { id: 'D00073', name: 'MUTIARA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '9', minStock: 1 },
            { id: 'D00074', name: 'KAIN BIRU', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '11,SK2', minStock: 1 },
            { id: 'D00075', name: 'KAIN KERLAP KERLIP BIRU', category: 'Dekorasi', stock: 9, unit: 'pcs', location: 'Gudang Utama', rack: '11,SK2', minStock: 1 },
            { id: 'D00076', name: 'KAIN KERLAP KERLIP GOLD', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '12', minStock: 1 },
            { id: 'D00077', name: 'CANDLE HOLDER T45CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '13', minStock: 1 },
            { id: 'D00078', name: 'LAMPION', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00079', name: 'PAPERCUP', category: 'Dekorasi', stock: 60, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00080', name: 'KOTAK SESERAHAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00081', name: 'STICK ESKRIM PLASTIK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00082', name: 'LILIN ULANG TAHUN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00083', name: 'KERTAS KADO', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00084', name: 'RANSEL ANAK', category: 'Dekorasi', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00085', name: 'PITA SERUT', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '15', minStock: 1 },
            { id: 'D00086', name: 'GELAS CARAFE T15CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00087', name: 'BORRBY LENTERA 28CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00088', name: 'GOTTGORA LENTERA 25CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00089', name: 'SANGKAR DEKORASI 15CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00090', name: 'SANGKAR DEKORASI 20CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00091', name: 'SANGKAR DEKORASI 15CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '16', minStock: 1 },
            { id: 'D00092', name: 'ALOHA TOPLES 4L', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '17', minStock: 1 },
            { id: 'D00093', name: 'DREAM CATCHER WHITE', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '17', minStock: 1 },
            { id: 'D00094', name: 'SERVER ROUND 2LAYER INFORMA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00095', name: 'MC KATY PERANGKAT MAKAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00096', name: 'GLASS CAKE DIA30CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00097', name: 'VINTER CANDLE STICK 20CM IKEA', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00098', name: 'LAMPU TIDUR HIAS 20CM', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00099', name: 'GLASS CANDLE HOLDER 15CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00100', name: 'GLASS CANDLE HOLDER 10CM', category: 'Dekorasi', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00101', name: 'GLASS CANDLE HOLDER SQUARE 5CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00102', name: 'CANDLE DISH DIA18CM IKEA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00103', name: 'LILIN POETABLE BATRE T6CM MRDIY', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00104', name: 'LILIN 20CM PINK', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '18', minStock: 1 },
            { id: 'D00105', name: 'PITA JEPANG HIJAU', category: 'Dekorasi', stock: 42, unit: 'pcs', location: 'Gudang Utama', rack: '19', minStock: 1 },
            { id: 'D00106', name: 'PITA JEPANG BIRU', category: 'Dekorasi', stock: 41, unit: 'pcs', location: 'Gudang Utama', rack: '19', minStock: 1 },
            { id: 'D00107', name: 'PITA JEPANG PINK', category: 'Dekorasi', stock: 40, unit: 'pcs', location: 'Gudang Utama', rack: '19', minStock: 1 },
            { id: 'D00108', name: 'CAKE LAYER 3 PUTIH', category: 'Dekorasi', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00109', name: 'CAKE LAYER 3 HIJAU', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00110', name: 'BOLA DISKO BESAR', category: 'Dekorasi', stock: 15, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00111', name: 'BOLA DISKO KECIL', category: 'Dekorasi', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00112', name: 'TELENAN BATANG POHON', category: 'Dekorasi', stock: 9, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00113', name: 'SALT PAPER CASE BENTUK BURUNG', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00114', name: 'PATUNG RUSA KUNO', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '20', minStock: 1 },
            { id: 'D00115', name: 'DECORATIVE VASE INFORMA T50CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '21', minStock: 1 },
            { id: 'D00116', name: 'LABU UKUR 1000ML', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00117', name: 'BEAKER GLASS 500ML', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00118', name: 'MEASURING CYLINDER', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00119', name: 'ERLENMEYER 100ML', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00120', name: 'ERLENMEYER 250ML', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00121', name: 'KORKEN BOTOL T20CM IKEA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00122', name: 'CYCLONE GLASS T21CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00123', name: 'KIG BOWL BLUE DIA12CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00124', name: 'KIG BOWL BLUE DIA7CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00125', name: 'TABLE NUMBER 10X20', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00126', name: 'TABLE NUMBER 15X10', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00127', name: 'TABLE NUMBER 15X20', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00128', name: 'STAND CARD 10X20', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00129', name: 'PIPET', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '22', minStock: 1 },
            { id: 'D00130', name: 'KAIN HITAM EVENT', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '23', minStock: 1 },
            { id: 'D00131', name: 'STETOSKOP HIJAU', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00132', name: 'FEATHER PEN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00133', name: 'INTRODUCTORY ORGANIC SET', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00134', name: 'BOTOL SCOT DURAN 400ML', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00135', name: 'BOTOL SCOT DURAN 200ML', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00136', name: 'BOTOL ASI', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00137', name: 'SUNTIKAN MAINAN', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '24', minStock: 1 },
            { id: 'D00138', name: 'PASIR PANTAI KERANG', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '25', minStock: 1 },
            { id: 'D00139', name: 'CHALKBOARD 20X15', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '26', minStock: 1 },
            { id: 'D00140', name: 'CHALKBOARD 30X20', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '26', minStock: 1 },
            { id: 'D00141', name: 'LAMPU TIRAI KETUPAT', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '27', minStock: 1 },
            { id: 'D00142', name: 'GODAFTON IKEA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00143', name: 'CANDLE FLAMELESS TWILIGHT', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00144', name: 'VASE GLASS ACE T25CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00145', name: 'STOPEN IKEA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00146', name: 'LJUSANDE IKEA', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00147', name: 'CONE TREE GOLD INFORMA T23CM', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '29.36', minStock: 1 },
            { id: 'D00148', name: 'WHISKEY DECANTER', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00149', name: 'GLASS CANDLE HOLDER T15CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00150', name: 'VTG COBALT TEAPOT BLUE', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00151', name: 'VTG COBALT MUG BLUE', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00152', name: 'VTG COBALT CREAMER CASE BLUE', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00153', name: 'VTG COBALT GRAVY BOAT BLUE', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00154', name: 'VTG COBALT MUG PLATE BLUE', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00155', name: 'UMBUL UMBUL BALI T50CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00156', name: 'PHOTO FRAME 5R TOSCA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00157', name: 'FISHBOWL T20CM DIA9CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00158', name: 'VINTAGE ADDISON RUSS LONDON CLOCK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00159', name: 'GANTUNGAN BOHLAM NATAL', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00160', name: 'GANTUNGAN POHON NATAL HIJAU', category: 'Dekorasi', stock: 72, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00161', name: 'GANTUNGAN KUDA SILVER', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00162', name: 'SLING MERAH 4M', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00163', name: 'SLING MERAH 2M', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00164', name: 'JARING WHITE', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00165', name: 'JARING GOLD', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00166', name: 'TANGKAI CHERRY', category: 'Dekorasi', stock: 24, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00167', name: 'TANGKAI DAUN GREEN', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00168', name: 'TANGKAI DAUN GOLD', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00169', name: 'TANGKAI DAUN CREAM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '30', minStock: 1 },
            { id: 'D00170', name: 'POHON NATAL MINI 10CM', category: 'Dekorasi', stock: 11, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00171', name: 'POHON NATAL MINI 15CM', category: 'Dekorasi', stock: 9, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00172', name: 'POHON NATAL MINI 20CM', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00173', name: 'POHON NATALMINI 30CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00174', name: 'GANTUNGAN PINTU NATAL DIA30CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00175', name: 'GANTUNGAN PINTU NATAL DIA60CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00176', name: 'PITA MAROON BLUDURU 30CM', category: 'Dekorasi', stock: 44, unit: 'pcs', location: 'Gudang Utama', rack: '31', minStock: 1 },
            { id: 'D00177', name: 'GANTUNGAN KAOSKAKI BESAR 40CM', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00178', name: 'GANTUNGAN KAOSAKAKI SEDANG 30CM', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00179', name: 'GANTUNGAN KAOSKAKI KECIL 25CM', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00180', name: 'GANTUNGAN POHON NATAL SILVER', category: 'Dekorasi', stock: 23, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00181', name: 'GANTUNGAN MERRY CHRISMAST 60X20', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00182', name: 'GANTUNGAN MERRY CHRISMAST 40X15', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00183', name: 'GANTUNGAN MERRY CHRISMAST 30X15', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00184', name: 'GANTUNGAN MERRY CHRISMAST 15X7', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00185', name: 'GARLAND ARTIFICIAL SILVER 120CM', category: 'Dekorasi', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00186', name: 'GARLAND ARTIFICIAL GOLD 120CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00187', name: 'GANTUNGAN PERMEN PAYUNG MERAH PUTIH', category: 'Dekorasi', stock: 113, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00188', name: 'GANTUNGAN PERMEN BALON MERAH PUTIH', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00189', name: 'GANTUNGAN PERMEN PAYUNG MERAH', category: 'Dekorasi', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00190', name: 'GANTUNGAN PERMEN PAYUNG GOLD', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00191', name: 'GANTUNGAN GINGERMAN MERAH', category: 'Dekorasi', stock: 9, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00192', name: 'BOLA CHERRY', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '32', minStock: 1 },
            { id: 'D00193', name: 'NUTRACKER BESAR', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '33', minStock: 1 },
            { id: 'D00194', name: 'NUTRACKER SEDANG', category: 'Dekorasi', stock: 11, unit: 'pcs', location: 'Gudang Utama', rack: '33', minStock: 1 },
            { id: 'D00195', name: 'NUTRACKER KECIL', category: 'Dekorasi', stock: 11, unit: 'pcs', location: 'Gudang Utama', rack: '33', minStock: 1 },
            { id: 'D00196', name: 'GANTUNGAN NUTRACKER SEDANG', category: 'Dekorasi', stock: 19, unit: 'pcs', location: 'Gudang Utama', rack: '33', minStock: 1 },
            { id: 'D00197', name: 'GANTUNGAN NUTRACKER KECIL', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '33', minStock: 1 },
            { id: 'D00198', name: 'LAMPU THUMBLER WARM (KABEL PUTIH)', category: 'Dekorasi', stock: 46, unit: 'pcs', location: 'Gudang Utama', rack: '34', minStock: 1 },
            { id: 'D00199', name: 'MILL&BAY WATER HYACINTH T30 DIA30', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00200', name: 'MILL&BAY WATER HYACINTH T25 DIA30', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00201', name: 'MILL&BAY WATER HYACINTH T35 DIA15', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00202', name: 'MILL&BAY WATER HYACINTH T35 DIA30', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00203', name: 'POT BUNGA ROTAN T45', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00204', name: 'LAMPU GANTUNG KRISTAL', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00205', name: 'KAIN KERLAP KERLIP SILVER', category: 'Dekorasi', stock: 21, unit: 'pcs', location: 'Gudang Utama', rack: '35,SK5', minStock: 1 },
            { id: 'D00206', name: 'FIGURINE INFORMA', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00207', name: 'UNIQUE BOTTLE', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00208', name: 'ONE TWO CUPS PLATE GOLD DIA25', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00209', name: 'ONYX DINNER PLATE', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00210', name: 'CANDLE HOLDER KUNINGAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00211', name: 'PATAKA DESK T35', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00212', name: 'RESERVED TABLE SIGN 15X5', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '36', minStock: 1 },
            { id: 'D00213', name: 'TAMBANG DEKORASI BAJAK LAUT', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00214', name: 'JARING IKAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00215', name: 'TEROPONG BAJAK LAUT', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00216', name: 'PEDANG BAJAK LAUT', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00217', name: 'TUTUP MATA BAJAK LAUT', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00218', name: 'BAN PELAMPUNG DUMMY', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00219', name: 'SETIR KAPAL LAUT KECIL', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00220', name: 'KERANG', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '37', minStock: 1 },
            { id: 'D00221', name: 'HANGING SKELETON', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00222', name: 'POHON AGLONEMA 90CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00223', name: 'BUNGA POT GOLD 65CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00224', name: 'TEDDY BEAR 150CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00225', name: 'TEDDY BEAR 90CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00226', name: 'TEDDY BEAR 60CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00227', name: 'STANDING TEDDY BEAR 65CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00228', name: 'STANDING MERRY MEYER 55CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00229', name: 'SANTA CLAUSE WHITE GOLD 30CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00230', name: 'TABLE LANTERN MAROCO INFORMA 50CM', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00231', name: 'TABLE LANTERN MAROCO INFORMA 40CM', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00232', name: 'TABLE LANTERN MAROCO INFORMA 35CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00233', name: 'TABLE LANTERN MAROCO INFORMA 30CM', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00234', name: 'STEROFOAM RADIO', category: 'Dekorasi', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00235', name: 'STEROFOAM KAKTUS', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00236', name: 'KOTAK KADO NATAL', category: 'Dekorasi', stock: 50, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00237', name: 'KOTAK KADO NATAL BESEK', category: 'Dekorasi', stock: 25, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00238', name: 'KOTAK KADO NATAL TRANSPARAN', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00239', name: 'KOTAK KADO NATAL KERTAS MINYAK', category: 'Dekorasi', stock: 28, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00240', name: 'GLOBE DIA30CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00241', name: 'GLOBE DIA20CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00242', name: 'POT GERABAH COKELAT 35CM', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00243', name: 'SAYUR BUAH ARTIFICIAL', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00244', name: 'KOTAK POLYFOAM 20X20', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00245', name: 'KOTAK POLYFOAM 40X40', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00246', name: 'POT KECIL DAUN RUMBAI', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00247', name: 'HMR BULAN SABIT 40CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00248', name: 'HMR BULAN SABIT 30CM', category: 'Dekorasi', stock: 18, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00249', name: 'HMR LAMPION 50CM', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00250', name: 'HMR LAMPION 40CM', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00251', name: 'GLITTERY HIASAN NATAL', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00252', name: 'GLITTERY HIASAN RAMADHAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00253', name: 'TOTEM JANGKAR 60CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00254', name: 'PAGAR PLASTIK 75X45', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00255', name: 'PAGAR PLASTIK 60X30', category: 'Dekorasi', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00256', name: 'DRIED PHALANS', category: 'Dekorasi', stock: 22, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00257', name: 'ANYAMAN KECIL NATAL MIX', category: 'Dekorasi', stock: 22, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00258', name: 'PALEM KERING COKELAT', category: 'Dekorasi', stock: 11, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00259', name: 'PALEM KERING PINK', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00260', name: 'OBOR BAMBU 90CM', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00261', name: 'HMR KOTAK IMLEK 30X30', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00262', name: 'LAMPION IMLEK PUTIH', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00263', name: 'LAMPION IMLEK MERAH', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00264', name: 'LAMPION IMLEK KUNING', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00265', name: 'LAMPION IMLEK BIRU', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00266', name: 'BUNGA MAWAR KERTAS MIX', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00267', name: 'XMAS DEER LIGHT STANDING 70X30', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00268', name: 'ANYAMAN KETUPAT BESAR', category: 'Dekorasi', stock: 39, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00269', name: 'ANYAMAN KETUPAT SEDANG', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00270', name: 'ANYAMAN KETUPAT KECIL', category: 'Dekorasi', stock: 80, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00271', name: 'LAMPU THUMBLER WHITE (KABEL HITAM)', category: 'Dekorasi', stock: 35, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00272', name: 'LAMPU THUMBLER WARM (KABEL HITAM)', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00273', name: 'FRAME PUTIH 45X34', category: 'Dekorasi', stock: 24, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00274', name: 'MATRAS PUZZLE 30X30', category: 'Dekorasi', stock: 90, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00275', name: 'XMAS POLY VILLAGE TRAIN WITH MUSIC', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00276', name: 'XMAS POLY VILLAGE FERRIS WHEEL', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00277', name: 'LAMPU TANGKAI HIAS BUNGA PUTIH', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00278', name: 'GOTTGORA LANTERN 40CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00279', name: 'BULU ANGSA CREAM 50CM', category: 'Dekorasi', stock: 24, unit: 'pcs', location: 'Gudang Utama', rack: '38', minStock: 1 },
            { id: 'D00280', name: 'BULU ANGSA PUTIH 50CM', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '38', minStock: 1 },
            { id: 'D00281', name: 'BULU ANGSA COKELAT 50CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '38', minStock: 1 },
            { id: 'D00282', name: 'BULU ANGSA HITAM 50CM', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '38', minStock: 1 },
            { id: 'D00283', name: 'BULU ANGSA PUTIH 30CM', category: 'Dekorasi', stock: 11, unit: 'pcs', location: 'Gudang Utama', rack: '38', minStock: 1 },
            { id: 'D00284', name: 'LAMPU GANTUNG 10L WARM', category: 'Dekorasi', stock: 40, unit: 'pcs', location: 'Gudang Utama', rack: '39', minStock: 1 },
            { id: 'D00285', name: 'ROTATING GENIE LAMP', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '39', minStock: 1 },
            { id: 'D00286', name: 'VINTAGE GLASS BOTTLE 15CM', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '40 (MBAK MEN)', minStock: 1 },
            { id: 'D00287', name: 'NORDIC BOTTLE 13CM', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '40 (MBAK MEN)', minStock: 1 },
            { id: 'D00288', name: 'BOLA NATAL MERAH MIX', category: 'Dekorasi', stock: 404, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00289', name: 'BOLA NATAL GOLD MIX', category: 'Dekorasi', stock: 293, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00290', name: 'BOLA NATAL SILVER MIX', category: 'Dekorasi', stock: 323, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00291', name: 'BOLA NATAL HIJAU MIX', category: 'Dekorasi', stock: 55, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00292', name: 'BOLA NATAL BIRU MIX', category: 'Dekorasi', stock: 160, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00293', name: 'TAMPAH DIA60', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00294', name: 'TAMPAH DIA55', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00295', name: 'TAMPAH DIA40', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00296', name: 'PORSELEN CHINA', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00297', name: 'LED GLASS CANDLE 15CM', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '41', minStock: 1 },
            { id: 'D00298', name: 'BANTAL MOTIF MIX', category: 'Dekorasi', stock: 35, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00299', name: 'KARPET ROTAN', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00300', name: 'TENDA INDIAN', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00301', name: 'POHON NATAL PNP', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00302', name: 'LAMPU HIAS XMAS RED', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00303', name: 'LAMPU GANTUNG HIAS', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00304', name: 'LAMPU TAMAN', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00305', name: 'POT BUNGA ROTAN T38', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00306', name: 'KERANJANG PIKNIK ROTAN', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00307', name: 'KERANJANG PIKNIK ROTAN DIA30', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00308', name: 'STANDING POHON NATAL 90CM', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00309', name: 'SELIMUT SALUR PUTIH 180X200', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK1', minStock: 1 },
            { id: 'D00310', name: 'SELIMUT MOTIF CATUR 180X40', category: 'Dekorasi', stock: 15, unit: 'pcs', location: 'Gudang Utama', rack: 'SK1', minStock: 1 },
            { id: 'D00311', name: 'KAIN MOTIF AWAN EX PELINDO', category: 'Dekorasi', stock: 17, unit: 'pcs', location: 'Gudang Utama', rack: 'SK1', minStock: 1 },
            { id: 'D00312', name: 'KAIN MOTIF BUNGA TROPIC', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: 'SK1', minStock: 1 },
            { id: 'D00313', name: 'TAPLAK MOTIF AWAN EX PELINDO', category: 'Dekorasi', stock: 22, unit: 'pcs', location: 'Gudang Utama', rack: 'SK1', minStock: 1 },
            { id: 'D00314', name: 'KARPET MOTIF SONGKET', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK2', minStock: 1 },
            { id: 'D00315', name: 'KAIN MOTIF SONGKET', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'SK2', minStock: 1 },
            { id: 'D00316', name: 'KARPET MOTIF PAKISTAN DUPATTA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK2', minStock: 1 },
            { id: 'D00317', name: 'TAPLAK GREY 140X40', category: 'Dekorasi', stock: 26, unit: 'pcs', location: 'Gudang Utama', rack: 'SK2', minStock: 1 },
            { id: 'D00318', name: 'TAPLAK MOTIF KOTAK KUNING PUTIH 200X50', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: 'SK2', minStock: 1 },
            { id: 'D00319', name: 'KAIN PUTIH BESAR', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK3', minStock: 1 },
            { id: 'D00320', name: 'KAIN PUTIH RENDA', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: 'SK3', minStock: 1 },
            { id: 'D00321', name: 'KAIN PUTIH POTONG', category: 'Dekorasi', stock: 32, unit: 'pcs', location: 'Gudang Utama', rack: 'SK3', minStock: 1 },
            { id: 'D00322', name: 'KAIN PUTIH', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: 'SK3,SK8', minStock: 1 },
            { id: 'D00323', name: 'KAIN KERLAP KERLIP PINK MUDA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00324', name: 'KAIN KERLAP KERLIP PINK TUA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00325', name: 'KAIN KERLAP KERLIP UNGU', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00326', name: 'TAPLAK MOTIF KOTAK MERAH PUTIH 200X50', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00327', name: 'TULLE GLITER UNGU', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00328', name: 'TULLE GLITER PINK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00329', name: 'TULLE GLITER PEACH', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00330', name: 'OSTRICH PINK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00331', name: 'KAIN UNGU RENDA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00332', name: 'KAIN PINK RENDA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00333', name: 'KAIN PINK MUDA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00334', name: 'KAIN PINK TUA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00335', name: 'TAPLAK PINK RENDA', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00336', name: 'TAPLAK PINK', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: 'SK4', minStock: 1 },
            { id: 'D00337', name: 'TAPLAK GOLD', category: 'Dekorasi', stock: 18, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00338', name: 'LIST RENDA GOLD', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00339', name: 'LIST TAPLAK MEJA GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00340', name: 'TAPLAK KARUNG GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00341', name: 'KAIN GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00342', name: 'KAIN COKELAT CHIFON', category: 'Dekorasi', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00343', name: 'KAIN HIJAU MUDA CHIFON', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00344', name: 'KAIN TOSCA CHIFON', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00345', name: 'KAIN HIJAU', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00346', name: 'TAPLAK MATCHA', category: 'Dekorasi', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: 'SK5', minStock: 1 },
            { id: 'D00347', name: 'TAPLAK BIRU BESAR RENDA GOLD', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00348', name: 'TAPLAK BIRU LAUT', category: 'Dekorasi', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00349', name: 'KAIN BIRU LAUT', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00350', name: 'KAIN BIRU MUDA CHIFON', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00351', name: 'KAIN BIRU MUDA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00352', name: 'TAPLAK MOTIF KOTAK BIRU PUTIH', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00353', name: 'TAPLAK BIRU MUDA RENDA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00354', name: 'TAPLAK BIRU TUA', category: 'Dekorasi', stock: 23, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6,SK2', minStock: 1 },
            { id: 'D00355', name: 'TAPLAK HITAM', category: 'Dekorasi', stock: 17, unit: 'pcs', location: 'Gudang Utama', rack: 'SK6', minStock: 1 },
            { id: 'D00356', name: 'KAIN MAROON BLUDRU', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK7', minStock: 1 },
            { id: 'D00357', name: 'KAIN MAROON', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'SK7', minStock: 1 },
            { id: 'D00358', name: 'HORDENG MERAH', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK7', minStock: 1 },
            { id: 'D00359', name: 'KAIN MIX', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'SK8', minStock: 1 },
            { id: 'D00360', name: 'KAIN IVORY', category: 'Dekorasi', stock: 7, unit: 'pcs', location: 'Gudang Utama', rack: 'SK8', minStock: 1 },
            { id: 'D00361', name: 'BOLA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '42 (EX AXIS)', minStock: 1 },
            { id: 'D00362', name: 'POMPA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '42 (EX AXIS)', minStock: 1 },
            { id: 'D00363', name: 'PLUIT', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '42 (EX AXIS)', minStock: 1 },
            { id: 'D00364', name: 'HORN', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '42 (EX AXIS)', minStock: 1 },
            { id: 'D00365', name: 'SCORE BOARD', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '42 (EX AXIS)', minStock: 1 },
            { id: 'D00366', name: 'GELAS CRYSTAL', category: 'Dekorasi', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '43', minStock: 1 },
            { id: 'D00367', name: 'SLATE COASTER', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '43', minStock: 1 },
            { id: 'D00368', name: 'SANGO TEA CUP SET', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '44', minStock: 1 },
            { id: 'D00369', name: 'HIASAN PIRING GANTUNG MOTIF BUNGA', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '44', minStock: 1 },
            { id: 'D00370', name: 'STYVES BOWL CUP', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '44', minStock: 1 },
            { id: 'D00371', name: 'INFORMA GLASS JAR 950ML', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '45', minStock: 1 },
            { id: 'D00372', name: 'PORSELEN 230CC CUP D SAVER', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '45', minStock: 1 },
            { id: 'D00373', name: 'CANDY BOWL', category: 'Dekorasi', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '45', minStock: 1 },
            { id: 'D00374', name: 'CAKE STAND', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '45', minStock: 1 },
            { id: 'D00375', name: 'ROUND JAR WITH LID 3000ML', category: 'Dekorasi', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '45', minStock: 1 },
            { id: 'D00376', name: 'TOPENG HITAM WOMEN', category: 'Dekorasi', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '46', minStock: 1 },
            { id: 'D00377', name: 'TOPENG HITAM WOMEN W/TIANG', category: 'Dekorasi', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '46', minStock: 1 },
            { id: 'D00378', name: 'DUMMY BOOK', category: 'Dekorasi', stock: 17, unit: 'pcs', location: 'Gudang Utama', rack: '46', minStock: 1 },
            { id: 'D00379', name: 'DUMMY METERAN LISTRIK', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '46', minStock: 1 },
            { id: 'D00380', name: 'TOPI BAJAK LAUT', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '46', minStock: 1 },
            { id: 'D00381', name: 'PIRING LIST EMAS DIA9', category: 'Dekorasi', stock: 18, unit: 'pcs', location: 'Gudang Utama', rack: '47', minStock: 1 },
            { id: 'D00382', name: 'PHOTO FRAME 5R MOTIF KERANG', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '47', minStock: 1 },
            { id: 'D00383', name: 'PHOTO FRAME 4R UKIR GOLD', category: 'Dekorasi', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '47', minStock: 1 },
            { id: 'D00384', name: 'PHOTO FRAME 5R BROWN', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '47', minStock: 1 },
            { id: 'D00385', name: 'STEROFOAM LAMPU ALADIN', category: 'Dekorasi', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00386', name: 'VAS BUNGA KERANJANG', category: 'Dekorasi', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00387', name: 'ORNAMEN SALJU', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00388', name: 'FLAMELESS CANDLE INFORMA', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '29', minStock: 1 },
            { id: 'D00389', name: 'BAKI KAYU 30X20X5', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00390', name: 'LETTER BOARD 30X30', category: 'Dekorasi', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'D00391', name: 'ACRYLIC SIGNAGE DISPLAY A6', category: 'Dekorasi', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0001', name: 'PRINTER EPSON L3210', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0002', name: 'PRINTER EPSON L3211', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0003', name: 'PRINTER BROTHER', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0004', name: 'LG TV 55"', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0005', name: 'LG TV 43"', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0006', name: 'MATADOR TV', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0007', name: 'IGLOO COOLER BOX GREY', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0008', name: 'HT', category: 'Elektronik', stock: 15, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0009', name: 'BACKDROP PORTABLE', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0010', name: 'TROLEY DORONG', category: 'Elektronik', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0011', name: 'TROLEY TARIK', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0012', name: 'SCAFOLDING', category: 'Elektronik', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0013', name: 'TRIPOD SIGNAGE', category: 'Elektronik', stock: 39, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0014', name: 'RAM', category: 'Elektronik', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0015', name: 'KRISBOW CLEANING SET', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0016', name: 'MISTYFAN', category: 'Elektronik', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0017', name: 'STANDING TV', category: 'Elektronik', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0018', name: 'VACUUM CLEANER AERO21 INOX', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0019', name: 'VACUUM HAN RIVER', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0020', name: 'KULKAS MINIBAR GEA 89L GMB91', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0021', name: 'KULKAS MINIBAR GEA 46L GMB50', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0022', name: 'NOISE SPEAKER 12\'', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0023', name: 'SAFETY HELMET BIRU', category: 'Elektronik', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0024', name: 'SAFETY HELMET KUNING', category: 'Elektronik', stock: 41, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0025', name: 'SAFETY HELMET ORANGE', category: 'Elektronik', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0026', name: 'SAFETY ROMPI HIJAU', category: 'Elektronik', stock: 63, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0027', name: 'SAFETY ROMPI KUNING', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0028', name: 'SAFETY ROMPI ORANGE', category: 'Elektronik', stock: 35, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0029', name: 'BODY HARNES', category: 'Elektronik', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0030', name: 'SARUNG TANGAN LISTRIK', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0031', name: 'ACRYLIC A5 2 KAKI', category: 'Elektronik', stock: 18, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0032', name: 'ACRYLIC A5 1 KAKI', category: 'Elektronik', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0033', name: 'ACRYLIC A4 2 KAKI', category: 'Elektronik', stock: 16, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0034', name: 'ACRYLIC A4 1 KAKI', category: 'Elektronik', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0035', name: 'STAND ACRYLIC 9X7', category: 'Elektronik', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0036', name: 'STAND ACRYLIC SIM/CARD HOLDER', category: 'Elektronik', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0037', name: 'ACRYLIC BROSUR HOLDER BESAR', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0038', name: 'ACRYLIC BROSUR HOLDER KECIL', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0039', name: 'ACRYLIC SEGITIGA 7X30', category: 'Elektronik', stock: 13, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0040', name: 'ACRYLIC SEGITIGA 7X25', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0041', name: 'ACRYLIC SEGITGA 8X30', category: 'Elektronik', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0042', name: 'ACRYLIC TABLE A6', category: 'Elektronik', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '49', minStock: 1 },
            { id: 'ES0043', name: 'SANDBAG', category: 'Elektronik', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0044', name: 'SETERIKA UAP ARIETE', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0045', name: 'MEASURING  TAPE', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0046', name: 'PAYUNG', category: 'Elektronik', stock: 14, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0047', name: 'TRASHBIN STORA 10L', category: 'Elektronik', stock: 12, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0048', name: 'TEKO LISTRIK', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0049', name: 'TOTE BAG TERPAL', category: 'Elektronik', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0050', name: 'KASUR ANGIN BESTWAY', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0051', name: 'BENDERA MERAH PUTIH 136X90', category: 'Elektronik', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0052', name: 'PATAKA', category: 'Elektronik', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0053', name: 'SAFETY SHOES', category: 'Elektronik', stock: 31, unit: 'pcs', location: 'Gudang Utama', rack: '48', minStock: 1 },
            { id: 'ES0054', name: 'SAFETY ROMPI BIRU MUDA', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0055', name: 'SAFETY ROMPI BIRU TUA', category: 'Elektronik', stock: 0, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0056', name: 'METERAN ROLL', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0057', name: 'POINTER LASER', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0058', name: 'KUNCI SHOCK', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0059', name: 'SAFETY HELMET PUTIH', category: 'Elektronik', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'ES0060', name: 'BAKI KAYU IKEA PUTH 57X37', category: 'Elektronik', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0001', name: 'BARSTOOL', category: 'Furniture', stock: 6, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0002', name: 'MEJA LESEHAN', category: 'Furniture', stock: 10, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0003', name: 'PUFF CHAIR BIRU', category: 'Furniture', stock: 5, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0004', name: 'PUFF CHAIR PUTIH', category: 'Furniture', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0005', name: 'RAK SUSUN 40X60X160', category: 'Furniture', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0006', name: 'RAK BROSUR SUSUN PUTIH', category: 'Furniture', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0007', name: 'COFFEE TABLE PUTIH', category: 'Furniture', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0008', name: 'PODIUM ACRYLIC', category: 'Furniture', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0009', name: 'MEJA BAKSO', category: 'Furniture', stock: 8, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0010', name: 'KURSI BAKSO', category: 'Furniture', stock: 20, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'FU0011', name: 'BENCH MERAH', category: 'Furniture', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: '', minStock: 1 },
            { id: 'SS0001', name: 'KABEL AKAI TO XLR 25M', category: 'Sound System', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0002', name: 'KABEK AKAI TO XLR 2m', category: 'Sound System', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0003', name: 'KABEL JACK 3.5', category: 'Sound System', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0004', name: 'KABEL XLR TO XLR 5m', category: 'Sound System', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0005', name: 'KABEL XLR TO XLR 10m', category: 'Sound System', stock: 4, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0006', name: 'KABEL XLR MALE TO JACK 3.5 1m', category: 'Sound System', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'SS0007', name: 'QA MIC WIREESS', category: 'Sound System', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT SOUND', minStock: 1 },
            { id: 'MM0001', name: 'KABEL LAN 5M', category: 'Multimedia', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0002', name: 'WIRELES RECEIVER TRANSMITTER', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0003', name: 'KABEL FO AUDIO NYK 1.5M', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0004', name: 'HEADSET LOGITEC', category: 'Multimedia', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0005', name: 'BLUETOOTH DONGLE 5.0', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0006', name: 'HEADPHONE SPLITTER 3.5MM 6PORT', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0007', name: 'ORBIT TELKOMSEL', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0008', name: 'USB 6 PORT', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0009', name: 'KABEL 3.5MM TO RCA STEREO 1M', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0010', name: 'TOSLINK CABLE', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0011', name: 'HDMI VIDEO CAPTURE', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0012', name: 'AUDIO CONVERTER', category: 'Multimedia', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0013', name: 'UGREEN ALL IN ONE DATA CABLE SET', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0014', name: 'SANDISK 128GB', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0015', name: 'USB 4GB', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0016', name: 'DONGLE HDMI', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 },
            { id: 'MM0017', name: 'KABEL HDMI 25M BAFO', category: 'Multimedia', stock: 3, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0018', name: 'KABEL HDMI 3M VENTION', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0019', name: 'KABEL HDMI 1M VENTION', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0020', name: 'SPLITTER HDMI 4PORT', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0021', name: 'EXTENDER HDMI TO LAN', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0022', name: 'USB EXTENTION 5M BIRU', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0023', name: 'USB EXTENTION 10M BIRU', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0024', name: 'USB EXTENTION 10M GREY', category: 'Multimedia', stock: 1, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT HDMI', minStock: 1 },
            { id: 'MM0025', name: 'WEB CAM MTECH', category: 'Multimedia', stock: 2, unit: 'pcs', location: 'Gudang Utama', rack: 'CONT MULMED', minStock: 1 }
];

// ======================================================================
// DATABASE & SESI (localStorage)
// ======================================================================
// [Database] Versi reset data transaksi; beda dari data tersimpan = riwayat transaksi dikosongkan
const DATA_RESET_VERSION = 1;

// [Database] Kosongkan data transaksi, pertahankan barang dan user
function resetTransactionalData(db) {
    ['loans', 'damages', 'purchases', 'requests', 'lost', 'consumables', 'activityLog', 'notifications', 'itemChanges']
        .forEach(key => { db[key] = []; });
    db.counters = {};
    db.eventMeta = {};
    db.dataResetVersion = DATA_RESET_VERSION;
}

// [Database] Data awal saat aplikasi pertama kali dibuka
function seedDB() {
    return {
        users: DEFAULT_ACCOUNTS.map(u => ({ ...u })),
        items: JSON.parse(JSON.stringify(IMPORTED_ITEMS)),
        loans: [], damages: [], purchases: [], requests: [], lost: [], consumables: [],
        activityLog: [], notifications: [], itemChanges: [], counters: {}, eventMeta: {},
        itemsDataVersion: ITEMS_DATA_VERSION, dataResetVersion: DATA_RESET_VERSION
    };
}

// [Database] Pastikan semua koleksi ada (kompatibel dengan data lama)
function normalizeDB(db) {
    ['users', 'items', 'loans', 'damages', 'purchases', 'requests', 'lost', 'consumables', 'activityLog', 'notifications', 'itemChanges']
        .forEach(k => { db[k] = db[k] || []; });
    db.counters = db.counters || {};
    db.eventMeta = db.eventMeta || {};
    return db;
}

// [Database] Simpan database ke localStorage; false bila gagal (kuota penuh)
function persistDB(db) {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        return true;
    } catch (e) {
        toast('Penyimpanan penuh (foto terlalu besar/banyak). Data terakhir gagal disimpan.', 'danger');
        return false;
    }
}

// [Database] Baca database dan jalankan migrasi (reset transaksi, daftar barang, unit barang)
function getDB() {
    let db = null;
    try { db = JSON.parse(localStorage.getItem(DB_KEY)); } catch (e) { db = null; }
    if (!db) {
        db = seedDB();
        ensureItemUnits(db);
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        return db;
    }
    normalizeDB(db);
    if (db.dataResetVersion !== DATA_RESET_VERSION) {
        resetTransactionalData(db);
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    }
    if (db.itemsDataVersion !== ITEMS_DATA_VERSION) {
        db.items = JSON.parse(JSON.stringify(IMPORTED_ITEMS));
        db.itemsDataVersion = ITEMS_DATA_VERSION;
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    }
    if (ensureItemUnits(db)) localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db;
}

// [Database] Simpan database sekaligus catat riwayat dan notifikasi perubahan
function saveDB(db) {
    let oldDb = {};
    try { oldDb = JSON.parse(localStorage.getItem(DB_KEY)) || {}; } catch (e) {  }
    try { syncHistory(oldDb, db, false); } catch (e) { console.error('Sinkronisasi riwayat gagal', e); }
    const ok = persistDB(db);
    refreshBell();
    return ok;
}

// [Login] Baca sesi user yang sedang login
function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
}

// [Login] Simpan sesi user setelah login
function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, username: user.username, name: user.name, role: user.role }));
}

// [Login, Logout] Hapus sesi
function clearSession() { localStorage.removeItem(SESSION_KEY); }

// [Semua halaman] User yang sedang login
function currentUser() { return getSession(); }

// [Semua halaman] Cek peran user (akses menu, tombol, dan aksi)
function hasRole(...roles) {
    const u = currentUser();
    return !!u && roles.includes(u.role);
}

// ======================================================================
// KOMPONEN UMUM: toast, modal, filter tabel
// ======================================================================
// [Semua halaman] Notifikasi singkat di layar
function toast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' : type === 'danger' ? 'x-circle' : 'alert-triangle';
    el.innerHTML = `<i data-lucide="${icon}"></i><span>${escapeHtml(msg)}</span>`;
    container.appendChild(el);
    if (window.lucide) lucide.createIcons();
    setTimeout(() => { el.remove(); }, 3800);
}

// [Semua halaman] Buka modal bersama (semua form dan detail)
function openModal(title, bodyHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

// [Semua halaman] Tutup modal bersama
function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('modal-body').innerHTML = '';
}

// [Semua halaman bertabel › Filter] Nama bulan, nilai bawaan filter, dan state filter tiap tabel
const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const FILTER_DEFAULTS = { q: '', d: '', m: '', y: '', st: '', cat: '', f: 'all', kind: 'reguler' };
const FILTERS = {};

// [Semua halaman bertabel › Filter] Ambil state filter sebuah tabel
function filterState(name) {
    if (!FILTERS[name]) FILTERS[name] = { ...FILTER_DEFAULTS };
    return FILTERS[name];
}

// [Semua halaman bertabel › Filter] Cek tanggal sesuai filter bulan/tahun
function dateMatches(F, date) {
    date = String(date || '').slice(0, 10);
    return (!F.d || date === F.d) && (!F.m || date.slice(5, 7) === F.m) && (!F.y || date.slice(0, 4) === F.y);
}

// [Semua halaman bertabel › Filter] Cek kata kunci pencarian cocok dengan salah satu kolom
function queryMatches(q, fields) {
    return !q || fields.join(' ').toLowerCase().includes(q.toLowerCase());
}

// [Semua halaman bertabel › Filter] Ubah satu filter lalu render ulang halaman
function setFilter(name, key, value) {
    filterState(name)[key] = value;
    const active = document.activeElement;
    const caret = active && active.selectionStart;
    renderPage(currentPage);
    if (key === 'q') {
        const input = document.querySelector('[data-k="q"]');
        if (input) { input.focus(); try { input.setSelectionRange(caret, caret); } catch (e) {  } }
    }
}

// [Semua halaman bertabel › Filter] Kembalikan filter ke nilai bawaan
function resetFilter(name) {
    FILTERS[name] = { ...FILTER_DEFAULTS };
    renderPage(currentPage);
}

// [Semua halaman bertabel › Filter] Daftar tahun yang tersedia dari data
function yearOptions(dates) {
    const years = new Set(dates.map(d => String(d || '').slice(0, 4)).filter(y => y.length === 4));
    years.add(String(new Date().getFullYear()));
    return [...years].sort().reverse();
}

// [Semua halaman bertabel › Filter] Dropdown filter tambahan (kategori, status, jenis)
function filterSelect(name, key, options, allLabel) {
    const F = filterState(name);
    return `<select onchange="setFilter('${name}','${key}',this.value)"><option value="">${allLabel}</option>${options.map(([v, label]) =>
        `<option value="${escapeHtml(v)}" ${F[key] === v ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('')}</select>`;
}

// [Semua halaman bertabel › Filter] Bar filter: pencarian, bulan, tahun, dan filter tambahan
function filterBar(name, opts) {
    const F = filterState(name);
    const search = opts.placeholder
        ? `<input type="text" data-k="q" placeholder="${escapeHtml(opts.placeholder)}" value="${escapeHtml(F.q)}" oninput="setFilter('${name}','q',this.value)">` : '';
    const monthOptions = MONTH_NAMES.map((n, i) => [String(i + 1).padStart(2, '0'), n]);
    return `<div class="filter-bar rv-filter">${search}
        <input type="date" value="${F.d}" onchange="setFilter('${name}','d',this.value)" title="Tanggal">
        ${filterSelect(name, 'm', monthOptions, 'Semua bulan')}
        <select onchange="setFilter('${name}','y',this.value)"><option value="">Semua tahun</option>${(opts.years || yearOptions([])).map(y =>
            `<option ${F.y === y ? 'selected' : ''}>${y}</option>`).join('')}</select>
        ${opts.extra || ''}
        <button class="btn btn-secondary btn-sm" onclick="resetFilter('${name}')">Reset</button></div>`;
}

// ======================================================================
// NAVIGASI & KERANGKA HALAMAN
// ======================================================================
// [Sidebar] Menu utama per peran
const NAV_MAIN = [
    { id: 'dashboard',   label: 'Dashboard',            icon: 'layout-dashboard', roles: ROLE_ALL },
    { id: 'items',       label: 'Data Barang',          icon: 'package',          roles: ROLE_ALL },
    { id: 'loans',       label: 'Peminjaman',           icon: 'arrow-up-right',   roles: ROLE_ALL },
    { id: 'returns',     label: 'Pengembalian',         icon: 'corner-down-left', roles: ROLE_ALL },
    { id: 'requests',    label: 'Pengajuan Pembelian',  icon: 'file-text',        roles: ROLE_ALL },
    { id: 'purchases',   label: 'Pembelian Barang',     icon: 'shopping-cart',    roles: ROLE_ADM },
    { id: 'damages',     label: 'Barang Rusak / MT',    icon: 'wrench',           roles: ROLE_ADM },
    { id: 'lost',        label: 'Barang Hilang',        icon: 'search-x',         roles: ROLE_ADM },
    { id: 'consumables', label: 'Barang Habis Pakai',   icon: 'package-minus',    roles: ROLE_ADM },
    { id: 'users',       label: 'Manajemen User',       icon: 'users',            roles: ['manajemen'] }
];
// [Sidebar] Menu bawah (Riwayat Aktivitas, Notifikasi)
const NAV_BOTTOM = [
    { id: 'history',       label: 'Riwayat Aktivitas', icon: 'history', roles: ROLE_ADM },
    { id: 'notifications', label: 'Notifikasi',        icon: 'bell',    roles: ROLE_ALL }
];

// [Topbar] Judul tiap halaman
const PAGE_TITLES = {
    dashboard: 'Dashboard', items: 'Data Barang', loans: 'Peminjaman', returns: 'Pengembalian',
    requests: 'Pengajuan Pembelian', purchases: 'Pembelian Barang Baru', damages: 'Barang Rusak / Maintenance',
    lost: 'Barang Hilang', consumables: 'Barang Habis Pakai / ATK', users: 'Manajemen User',
    history: 'Riwayat Aktivitas', notifications: 'Notifikasi'
};
// [Navigasi] Id halaman yang sedang aktif
let currentPage = 'dashboard';

// [Navigasi] Cek peran boleh membuka halaman
function canAccessPage(pageId) {
    const entry = [...NAV_MAIN, ...NAV_BOTTOM].find(n => n.id === pageId);
    return !!entry && hasRole(...entry.roles);
}

// [Sidebar › Badge Peminjaman] Jumlah pengajuan yang menunggu tindakan user ini
function loanActionCount() {
    const db = getDB();
    const u = currentUser();
    if (!u) return 0;
    if (u.role === 'admin') return db.loans.filter(l => l.status === 'menunggu_admin').length;
    if (u.role === 'manajemen') return 0;
    return db.loans.filter(l => l.requestedBy === u.name && l.status === 'menunggu_admin').length;
}

// [Sidebar › Badge Pengembalian] Jumlah pengembalian yang menunggu tindakan user ini
function returnActionCount() {
    const db = getDB();
    const u = currentUser();
    if (!u) return 0;
    if (u.role === 'admin') return db.loans.filter(l => l.status === 'menunggu_admin_pengembalian').length;
    if (u.role === 'manajemen') return db.loans.filter(l => l.status === 'menunggu_manajemen_pengembalian').length;
    return db.loans.filter(l => l.returnSubmittedBy === u.name && (l.status === 'menunggu_admin_pengembalian' || l.status === 'menunggu_manajemen_pengembalian')).length;
}

// [Sidebar] Render menu sesuai peran beserta badge
function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    const user = currentUser();
    if (!user) return;
    const db = getDB();
    const badgeCount = id => {
        if (id === 'requests' && hasRole(...ROLE_ADM)) return db.requests.filter(r => r.status === 'pending').length;
        if (id === 'loans') return loanActionCount();
        if (id === 'returns') return returnActionCount();
        if (id === 'notifications') return unreadCount();
        return 0;
    };
    const itemHtml = it => {
        const n = badgeCount(it.id);
        return `<div class="nav-item ${currentPage === it.id ? 'active' : ''}" role="link" tabindex="0"${currentPage === it.id ? ' aria-current="page"' : ''}
            onclick="navigateTo('${it.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}">
            <i data-lucide="${it.icon}"></i><span>${escapeHtml(it.label)}</span>${n > 0 ? `<span class="nav-badge">${n}</span>` : ''}
        </div>`;
    };
    const visible = list => list.filter(it => it.roles.includes(user.role));
    nav.innerHTML = visible(NAV_MAIN).map(itemHtml).join('')
        + '<div class="nav-spacer"></div>'
        + visible(NAV_BOTTOM).map(itemHtml).join('');
    if (window.lucide) lucide.createIcons();
}

// [Navigasi] Pindah halaman
function navigateTo(pageId) {
    currentPage = pageId;
    document.getElementById('page-title').textContent = PAGE_TITLES[pageId] || '';
    document.getElementById('sidebar').classList.remove('open');
    renderSidebar();
    renderPage(pageId);
}

// [Navigasi] Peta id halaman ke fungsi render
const PAGE_RENDERERS = {
    dashboard: renderDashboard, items: renderItemsPage, loans: renderLoansPage, returns: renderReturnsPage,
    requests: renderRequestsPage, purchases: renderPurchasesPage, damages: renderDamagesPage, lost: renderLostPage,
    consumables: renderConsumablesPage, users: renderUsersPage, history: renderHistoryPage, notifications: renderNotificationsPage
};

// [Navigasi] Render halaman ke area konten
function renderPage(pageId) {
    const render = PAGE_RENDERERS[pageId] || renderDashboard;
    document.getElementById('content-area').innerHTML = canAccessPage(pageId)
        ? render()
        : '<p class="text-muted">Anda tidak memiliki akses ke halaman ini.</p>';
    if (window.lucide) lucide.createIcons();
    if (afterRenderHooks[pageId]) afterRenderHooks[pageId]();
}

// [Navigasi] Aksi tambahan setelah halaman tertentu selesai dirender
const afterRenderHooks = {
    dashboard: function () {
        const track = document.getElementById('dash-track');
        if (!track) return;
        let raf = 0;
        track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(dashNavUpdate); }, { passive: true });
        dashNavUpdate();
        if (dashStat) dashCarouselFocus();
    },
    loans: function () {

        if (loanTab === 'event') {
            const wrap = document.getElementById('event-items-wrap');
            if (wrap && !wrap.children.length) addEventItemRow();
        }
    }
};

// ======================================================================
// HALAMAN: DASHBOARD
// ======================================================================
// [Dashboard › Aktivitas Terbaru] Lama sebuah aktivitas tampil (hari)
const ACTIVITY_LIFETIME_DAYS = 7;
// [Dashboard › Aktivitas Terbaru] Sisa waktu tampil sebuah aktivitas
const activityRemainingMs = activity => new Date(activity.ts).getTime() + ACTIVITY_LIFETIME_DAYS * 864e5 - Date.now();
// [Dashboard › Aktivitas Terbaru] Format sisa waktu (hari/jam/menit)
function formatCountdown(ms) {
    const minutes = Math.floor(ms / 6e4), days = Math.floor(minutes / 1440), hours = Math.floor(minutes % 1440 / 60);
    return days > 0 ? `${days} hari ${hours} jam` : `${hours} jam ${minutes % 60} menit`;
}
// [Dashboard › Kartu Statistik] Daftar kartu: kunci dan label (warna tiap kartu diatur di CSS lewat data-key)
const DASH_STATS = [
    { key: 'items',   label: 'Jenis Barang' },
    { key: 'low',     label: 'Stok Menipis' },
    { key: 'active',  label: 'Sedang Dipinjam' },
    { key: 'pending', label: 'Pengajuan Menunggu' }
];
// [Dashboard › Kartu Statistik] Kartu yang sedang dibuka (kosong = tidak ada)
let dashStat = '';
// [Dashboard › Kartu Statistik] Maksimal barang yang ditampilkan di detail kartu
const DASH_DETAIL_LIMIT = 30;

// [Dashboard › Kartu Statistik] Data tiap kartu: daftar isi dan halaman tujuan
function dashStatData(key, db) {
    if (key === 'items') return { list: db.items, page: ['items', 'Buka Data Barang'] };
    if (key === 'low') return { list: db.items.filter(i => i.stock <= i.minStock), page: ['items', 'Buka Data Barang'] };
    if (key === 'active') {
        const { groups, singles } = groupLoansByEvent(db.loans.filter(l => l.status === 'dipinjam'));
        return { list: [...Object.values(groups), ...singles.map(l => [l])], page: ['returns', 'Buka Pengembalian'] };
    }
    return { list: db.requests.filter(r => r.status === 'pending'), page: ['requests', 'Buka Pengajuan Pembelian'] };
}

// [Dashboard › Kartu Statistik] Klik kartu: kartu itu membesar (yang lain mengecil) dan daftar detailnya terbuka; klik lagi untuk menutup.
// Halaman tidak digambar ulang supaya animasi ukuran kartu berjalan mulus.
function openDashStat(key) {
    dashStat = dashStat === key ? '' : key;
    const row = document.getElementById('dash-stats'), box = document.getElementById('dash-detail');
    if (!row || !box) { renderPage('dashboard'); return; }
    row.classList.toggle('has-open', !!dashStat);
    row.querySelectorAll('.dash-card').forEach(card => {
        const on = card.dataset.key === dashStat;
        card.classList.toggle('selected', on);
        card.setAttribute('aria-pressed', on);
        card.querySelector('.dash-hint').textContent = on ? 'Tutup' : 'Lihat detail';
    });
    box.hidden = !dashStat;
    box.innerHTML = dashStat ? dashDetailHtml(dashStat, getDB()) : '';
    if (window.lucide) lucide.createIcons();
    dashCarouselFocus();
    if (dashStat) row.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// [Dashboard › Kartu Statistik › Mobile] Kartu tampil sebagai carousel geser pada layar sempit
const dashIsCarousel = () => window.matchMedia('(max-width: 760px)').matches;

// [Dashboard › Kartu Statistik › Mobile] Posisi gulir agar sebuah kartu berada di tengah carousel
function dashCardLeft(track, card) { return Math.max(0, card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2); }

// [Dashboard › Kartu Statistik › Mobile] Setelah animasi ukuran selesai, bawa kartu terpilih ke tengah carousel
function dashCarouselFocus() {
    const track = document.getElementById('dash-track');
    if (!track || !dashIsCarousel()) return;
    clearTimeout(dashCarouselFocus.t);
    dashCarouselFocus.t = setTimeout(() => {
        const card = track.querySelector('.dash-card.selected');
        if (card) track.scrollTo({ left: dashCardLeft(track, card), behavior: 'smooth' });
    }, 380);
}

// [Dashboard › Kartu Statistik › Mobile] Tombol geser kiri (-1) / kanan (+1): pindah ke kartu sebelah
function dashSlide(dir) {
    const track = document.getElementById('dash-track');
    if (!track) return;
    const cards = [...track.children], i = Math.max(0, Math.min(cards.length - 1, dashNearest(track) + dir));
    track.scrollTo({ left: i === 0 ? 0 : dashCardLeft(track, cards[i]), behavior: 'smooth' });
}

// [Dashboard › Kartu Statistik › Mobile] Indeks kartu yang paling dekat dengan tengah carousel
function dashNearest(track) {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, gap = Infinity;
    [...track.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < gap) { gap = d; best = i; } });
    return best;
}

// [Dashboard › Kartu Statistik › Mobile] Perbarui titik penanda dan status tombol geser sesuai posisi gulir
function dashNavUpdate() {
    const track = document.getElementById('dash-track'), nav = document.getElementById('dash-nav');
    if (!track || !nav) return;
    const atStart = track.scrollLeft <= 2, atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const cur = atStart ? 0 : atEnd ? track.children.length - 1 : dashNearest(track);
    nav.querySelectorAll('.dash-dot').forEach((d, i) => d.classList.toggle('on', i === cur));
    nav.querySelector('[data-dir="-1"]').disabled = atStart;
    nav.querySelector('[data-dir="1"]').disabled = atEnd;
}

// [Dashboard › Kartu Statistik] Daftar detail di bawah kartu yang dipilih
function dashDetailHtml(key, db) {
    const def = DASH_STATS.find(s => s.key === key), { list, page } = dashStatData(key, db), ctx = loanCtx(db);
    const shown = list.slice(0, DASH_DETAIL_LIMIT);
    let body;
    if (key === 'items' || key === 'low') body = itemPanelHtml(shown, false, {}, 'Tidak ada barang.');
    else if (key === 'active') body = rcList(shown.map(loans => loans[0].eventId ? eventLoanCard(loans, 'view') : regularLoanCard(loans[0], 'view', ctx)), 'Tidak ada peminjaman aktif.');
    else body = rcList(shown.map(requestCard), 'Tidak ada pengajuan yang menunggu.');
    return `${rcHead(`${def.label} (${list.length})`, '',
            `<button class="btn btn-secondary btn-sm" onclick="navigateTo('${page[0]}')">${page[1]}</button>
             <button class="btn btn-secondary btn-sm" onclick="openDashStat('${key}')"><i data-lucide="x"></i>Tutup</button>`)}
        ${body}
        ${list.length > shown.length ? `<p class="dash-detail-more text-muted">Menampilkan ${shown.length} dari ${list.length}. Buka halamannya untuk daftar lengkap.</p>` : ''}`;
}

// [Dashboard › Aktivitas Terbaru › Card] Tanggal dan status di atas, aktivitas, nama dan ID form, lalu tombol Detail + Waktu
function activityCard(a, opts = {}) {
    return rcCard({
        date: fmtDate(a.date), badges: statusBadge(a.status), menu: opts.menu,
        title: escapeHtml(a.title), onTitle: `showActivity('${a.id}')`,
        left: escapeHtml(a.who || a.user), right: escapeHtml(a.ref),
        extra: [a.eventCode && a.eventCode !== a.ref ? `<span class="rc-code">${escapeHtml(a.eventCode)}</span>` : '',
            opts.kind ? `${activityKindHtml(a)}${activityTotalQty(a) ? ` &middot; ${activityTotalQty(a)} unit` : ''}` : ''].join(' '),
        foot: { icon: 'eye', label: 'Detail', onclick: `showActivity('${a.id}')`, right: opts.countdown ? `Waktu: ${formatCountdown(activityRemainingMs(a))}` : '' }
    });
}

// [Dashboard] Kartu statistik yang bisa diklik dan daftar Aktivitas Terbaru
function renderDashboard() {
    const db = getDB();
    const recent = groupActivities(db.activityLog.filter(a => activityRemainingMs(a) > 0).sort((a, b) => b.ts.localeCompare(a.ts))).slice(0, 100);
    const stat = s => {
        const on = dashStat === s.key;
        return `<div class="dash-card${on ? ' selected' : ''}" data-key="${s.key}" role="button" tabindex="0" aria-pressed="${on}"
            onclick="openDashStat('${s.key}')" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDashStat('${s.key}'); }">
            <span class="dash-label">${s.label}</span>
            <span class="dash-value">${dashStatData(s.key, db).list.length}</span>
            <span class="dash-hint">${on ? 'Tutup' : 'Lihat detail'}</span></div>`;
    };
    return `
    <div class="dash-stats${dashStat ? ' has-open' : ''}" id="dash-stats">
        <div class="dash-track" id="dash-track">${DASH_STATS.map(stat).join('')}</div>
        <div class="dash-nav" id="dash-nav">
            <div class="dash-dots" aria-hidden="true">${DASH_STATS.map((_, i) => `<span class="dash-dot${i ? '' : ' on'}"></span>`).join('')}</div>
            <div class="dash-arrows">
                <button type="button" class="dash-arrow" data-dir="-1" aria-label="Kartu sebelumnya" onclick="dashSlide(-1)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
                <button type="button" class="dash-arrow" data-dir="1" aria-label="Kartu berikutnya" onclick="dashSlide(1)"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>
            </div>
        </div>
    </div>
    <section class="dash-detail" id="dash-detail"${dashStat ? '' : ' hidden'}>${dashStat ? dashDetailHtml(dashStat, db) : ''}</section>
    ${rcHead('Aktivitas Terbaru', `· tiap aktivitas tampil ${ACTIVITY_LIFETIME_DAYS} hari`,
        hasRole(...ROLE_ADM) ? `<button class="btn btn-secondary btn-sm" onclick="navigateTo('history')">Lihat semua riwayat</button>` : '')}
    ${rcList(recent.map(a => activityCard(a, { countdown: true })), `Belum ada aktivitas dalam ${ACTIVITY_LIFETIME_DAYS} hari terakhir.`)}`;
}

// ======================================================================
// UNIT BARANG: nomor, status new/second, harga, catatan
// ======================================================================
// [Unit Barang] Status unit yang tersedia (new/second)
const UNIT_STATUS = { new: 'New', second: 'Second' };
// [Unit Barang] Status peminjaman yang menahan unit (tidak bisa dipilih peminjaman lain)
const LOAN_UNIT_HOLD_STATUSES = ['menunggu_admin', 'dipinjam', 'menunggu_admin_pengembalian', 'menunggu_manajemen_pengembalian'];
// [Unit Barang] Status peminjaman yang sudah memotong stok
const LOAN_STOCK_OUT_STATUSES = ['dipinjam', 'menunggu_admin_pengembalian', 'menunggu_manajemen_pengembalian'];
// [Unit Barang] Format nomor unit (001, 002, ...)
const unitNumber = n => String(n).padStart(3, '0');
// [Data Barang › Detail Unit; Peminjaman › Pilih Unit; Pembelian Barang › Tabel] Label status unit
const unitStatusLabel = status => UNIT_STATUS[status] || UNIT_STATUS.new;
// [Data Barang › Detail Unit; Peminjaman › Pilih Unit; Pembelian Barang › Tabel] Badge status unit
const unitStatusBadge = status => `<span class="badge ${status === 'second' ? 'badge-warning' : 'badge-success'}">${unitStatusLabel(status)}</span>`;
// [Data Barang › Detail Unit; Peminjaman › Pilih Unit] Harga unit (kosong tampil "-")
const unitPriceText = price => (price === '' || price === undefined || price === null) ? '-' : fmtRupiah(price);
// [Data Barang › Pengajuan Perubahan] Satu baris ringkas data unit (pembanding perubahan)
const unitLine = u => u ? `${u.no} · ${unitStatusLabel(u.status)} · ${unitPriceText(u.price)} · ${u.note || '-'}` : '-';
// [Data Barang, Peminjaman › Pilih Unit] Pengurutan unit menurut nomor
const compareUnits = (a, b) => a.no.localeCompare(b.no, undefined, { numeric: true });
// [Data Barang › Pengajuan Perubahan] Salin daftar unit
const cloneUnits = units => (units || []).map(u => ({ ...u }));
// [Peminjaman, Pengembalian, Riwayat Aktivitas › Tabel & Detail] Nomor unit yang dipinjam
const unitNosText = loan => (loan.unitNos && loan.unitNos.length) ? `<br><small class="text-muted">Unit: ${loan.unitNos.join(', ')}</small>` : '';
// [Data Barang › Detail Unit & Pengajuan Perubahan] Ringkasan jumlah unit new/second
function unitSummaryText(units) {
    const list = units || [], second = list.filter(u => u.status === 'second').length;
    return `${list.length} unit (New: ${list.length - second}, Second: ${second})`;
}
// [Unit Barang] Buat daftar unit berurutan
function createUnits(startNumber, count, { status = 'new', price = '', note = '' } = {}) {
    return Array.from({ length: count }, (_, i) => {
        const unit = { no: unitNumber(startNumber + i), status };
        if (price !== '') unit.price = Number(price);
        if (note) unit.note = note;
        return unit;
    });
}
// [Unit Barang] Nomor unit berikutnya untuk sebuah barang
const nextUnitNumber = item => (item.units || []).reduce((max, u) => Math.max(max, parseInt(u.no, 10) || 0), 0) + 1;
// [Pembelian Barang; Data Barang › Tambah/Ubah Stok] Tambah unit baru di akhir daftar unit
function appendUnits(item, count, details) {
    if (!Array.isArray(item.units)) item.units = [];
    const created = createUnits(nextUnitNumber(item), count, details);
    item.units.push(...created);
    return created;
}
// [Peminjaman › Pilih Unit] Nomor unit yang sedang diajukan atau dipinjam
const occupiedUnitNos = (db, itemId) => new Set(db.loans
    .filter(l => l.itemId === itemId && LOAN_UNIT_HOLD_STATUSES.includes(l.status))
    .flatMap(l => l.unitNos || []));
// [Peminjaman, Laporan Rusak/Hilang/ATK › Pilih Unit; Data Barang › Detail Unit] Unit yang sedang rusak, hilang, atau habis terpakai (tidak bisa dipinjam/dilaporkan lagi)
function blockedUnitNos(db, itemId) {
    const nos = new Set();
    db.damages.forEach(d => { if (d.itemId === itemId && d.unitNo && d.status !== 'selesai') nos.add(d.unitNo); });
    db.lost.forEach(l => { if (l.itemId === itemId && l.unitNo && l.status !== 'ditemukan') nos.add(l.unitNo); });
    db.consumables.forEach(c => { if (c.itemId === itemId && c.unitNo && atkLevelOf(c).st !== 'tersedia' && c.status !== 'ditolak') nos.add(c.unitNo); });
    return nos;
}
// [Peminjaman › Pilih Unit; Data Barang › Detail Unit] Unit yang masih bisa dipinjam
function availableUnits(db, item, exclude = new Set()) {
    const occupied = occupiedUnitNos(db, item.id), blocked = blockedUnitNos(db, item.id);
    return (item.units || []).filter(u => !occupied.has(u.no) && !blocked.has(u.no) && !exclude.has(u.no));
}

// [Semua card › Detail Unit] Indeks unit per barang (ID barang → nomor unit → unit), dibangun ulang hanya bila database berubah
let unitIndexCache = { raw: null, map: null };
function unitIndex() {
    const raw = localStorage.getItem(DB_KEY);
    if (unitIndexCache.map && unitIndexCache.raw === raw) return unitIndexCache.map;
    const map = {};
    getDB().items.forEach(i => { map[i.id] = {}; (i.units || []).forEach(u => { map[i.id][u.no] = u; }); });
    unitIndexCache = { raw, map };
    return map;
}
// [Semua card › Detail Unit] Data satu unit; bila unit sudah tidak ada di Data Barang dipakai salinan (snapshot) atau hanya nomornya
const findUnit = (itemId, no, snapshot) => (unitIndex()[itemId] || {})[no] || snapshot || { no };
// [Semua card › Detail Unit] Salinan data unit yang disimpan bersama catatan, agar riwayat tetap lengkap
const unitSnapshot = (item, no) => { const u = (item.units || []).find(x => x.no === no) || { no }; return { no: u.no, status: u.status, price: u.price, note: u.note }; };
// [Aktivitas, Peminjaman, Pengembalian, Pembelian, Rusak/MT, Hilang, ATK › Card & Detail] Daftar unit: nomor, status, harga, catatan
function unitDetailsHtml(itemId, nos, snapshots) {
    if (!nos || !nos.length) return '';
    return `<ul class="unit-lines">${nos.map(no => {
        const u = findUnit(itemId, no, snapshots && snapshots[no]);
        return `<li class="unit-line"><span class="rc-chip">${escapeHtml(no)}</span>${u.status ? unitStatusBadge(u.status) : ''}`
            + `<span class="unit-line-price">${escapeHtml(unitPriceText(u.price))}</span>${u.note ? `<span class="unit-line-note">${escapeHtml(u.note)}</span>` : ''}</li>`;
    }).join('')}</ul>`;
}
// [Card › Detail] Blok berlabel berisi daftar unit (kosong bila tidak ada unit)
const unitBlockHtml = (label, itemId, nos, snapshots) => (nos && nos.length)
    ? `<div class="rc-detail-note"><b>${escapeHtml(label)}</b>${unitDetailsHtml(itemId, nos, snapshots)}</div>` : '';
// [Form kendala, Form laporan › Pilih Unit] Status tampilan tiap kotak pilih unit (pencarian, filter status, data terakhir), kunci = id kotak
const unitPickUi = {};
// [Form kendala, Form laporan › Pilih Unit] Id kotak diturunkan dari handler centang, jadi stabil antar render
const unitPickId = onToggle => 'upk_' + String(onToggle('')).replace(/[^\w]/g, '_').slice(0, 60);
// [Form kendala, Form laporan › Pilih Unit] Unit yang lolos pencarian dan filter status
function unitPickVisible(ui) {
    const q = (ui.q || '').trim().toLowerCase();
    const rows = ui.units.filter(u => (!ui.st || (u.status === 'second' ? 'second' : 'new') === ui.st)
        && (!q || [u.no, unitStatusLabel(u.status), u.price, unitPriceText(u.price), u.note].filter(v => v !== undefined && v !== null).join(' ').toLowerCase().includes(q)));
    return rows.sort((a, b) => ui.order === 'desc' ? compareUnits(b, a) : compareUnits(a, b));
}
// [Form kendala, Form laporan › Pilih Unit] Satu baris per unit: centang, nomor, status, harga, catatan (dipotong satu baris, lengkap saat disentuh/ditahan)
function unitPickTileHtml(u, ui) {
    const on = ui.selected.includes(u.no), locked = !on && ui.selected.length >= ui.max;
    const second = u.status === 'second', note = u.note || '';
    const hasPrice = !(u.price === '' || u.price === undefined || u.price === null);
    return `<label class="upk-row${on ? ' picked' : ''}${locked ? ' locked' : ''}" title="${escapeHtml(note || 'Tanpa catatan')}">
        <input type="checkbox" ${on ? 'checked' : ''} ${locked ? 'disabled' : ''} onchange="${ui.onToggle(u.no)}">
        <span class="upk-no">${escapeHtml(u.no)}</span>
        <span class="upk-st ${second ? 'second' : 'new'}">${second ? 'Second' : 'New'}</span>
        ${hasPrice ? `<span class="upk-price">${escapeHtml(unitPriceText(u.price))}</span>` : ''}
        <span class="upk-note${note ? '' : ' empty'}">${note ? escapeHtml(note) : 'Tanpa catatan'}</span>
    </label>`;
}
// [Form kendala, Form laporan › Pilih Unit] Keterangan jumlah unit tampil; petunjuk gulir bila lebih dari 3
const unitPickInfoText = (shown, total) => `${shown} dari ${total} unit${shown > 3 ? ' · gulir untuk lainnya' : ''}`;
// [Form kendala, Form laporan › Pilih Unit] Isi daftar kotak dan keterangan jumlah tampil (tanpa menyentuh kolom cari)
function unitPickPaint(pid) {
    const ui = unitPickUi[pid], grid = document.getElementById(pid + '-grid');
    if (!ui || !grid) return;
    const rows = unitPickVisible(ui);
    grid.innerHTML = rows.length ? rows.map(u => unitPickTileHtml(u, ui)).join('') : '<div class="upk-empty">Unit tidak ditemukan.</div>';
    const info = document.getElementById(pid + '-info');
    if (info) info.textContent = unitPickInfoText(rows.length, ui.units.length);
}
// [Form kendala, Form laporan › Pilih Unit] Ketik pencarian
function unitPickSearch(pid, value) { if (unitPickUi[pid]) { unitPickUi[pid].q = value; unitPickPaint(pid); } }
// [Form kendala, Form laporan › Pilih Unit] Filter status New / Second / semua; urutan nomor
function unitPickOrder(pid, order) { if (unitPickUi[pid]) { unitPickUi[pid].order = order; unitPickPaint(pid); } }
function unitPickStatus(pid, st) { if (unitPickUi[pid]) { unitPickUi[pid].st = st; unitPickPaint(pid); } }
// [Form kendala, Form laporan › Pilih Unit] Centang otomatis unit yang tampil (sisa kuota), atau lepas semua pilihan
function unitPickBulk(pid, mode) {
    const grid = () => document.getElementById(pid + '-grid');
    for (let guard = 0; guard < 500; guard++) {
        const g = grid();
        const target = g && g.querySelector(mode === 'fill' ? 'input[type=checkbox]:not(:checked):not(:disabled)' : 'input[type=checkbox]:checked');
        if (!target) break;
        target.click();
    }
}
// [Form kendala, Form laporan › Pilih Unit] Pemilih unit ringkas: cari, filter status, kotak kecil bisa digulir. onToggle(nomor) mengembalikan teks handler onchange
function unitPickCardsHtml(units, selected, max, onToggle) {
    if (!units.length) return '<div class="rc-empty">Tidak ada unit yang bisa dipilih.</div>';
    const pid = unitPickId(onToggle), prev = unitPickUi[pid] || {};
    const ui = unitPickUi[pid] = { units, selected, max, onToggle, q: prev.q || '', st: prev.st || '', order: prev.order || 'asc' };
    const bar = `<div class="upk-bar">
        <input type="search" class="upk-q" placeholder="Cari nomor / harga / catatan..." value="${escapeHtml(ui.q)}" oninput="unitPickSearch('${pid}', this.value)">
        <select class="upk-sel" onchange="unitPickStatus('${pid}', this.value)">
            <option value="">Semua status</option><option value="new"${ui.st === 'new' ? ' selected' : ''}>New</option><option value="second"${ui.st === 'second' ? ' selected' : ''}>Second</option></select>
        <select class="upk-sel" onchange="unitPickOrder('${pid}', this.value)">
            <option value="asc">Nomor terkecil</option><option value="desc"${ui.order === 'desc' ? ' selected' : ''}>Nomor terbesar</option></select></div>`;
    const rows = unitPickVisible(ui);
    return `<div class="upk" id="${pid}">
        ${bar}
        <div class="upk-meta"><span id="${pid}-info">${unitPickInfoText(rows.length, units.length)}</span>
            <span class="upk-acts"><button type="button" onclick="unitPickBulk('${pid}','fill')">Pilih otomatis</button><button type="button" onclick="unitPickBulk('${pid}','clear')">Reset</button></span></div>
        <div class="upk-grid" id="${pid}-grid">${rows.length ? rows.map(u => unitPickTileHtml(u, ui)).join('') : '<div class="upk-empty">Unit tidak ditemukan.</div>'}</div>
    </div>`;
}
// [Database (getDB)] Buat unit untuk barang yang belum punya
function ensureItemUnits(db) {
    let changed = false;
    db.items.forEach(item => {
        if (Array.isArray(item.units)) return;
        const borrowedOut = (db.loans || [])
            .filter(l => l.itemId === item.id && LOAN_STOCK_OUT_STATUSES.includes(l.status))
            .reduce((sum, l) => sum + l.qty, 0);
        item.units = createUnits(1, Math.max(0, item.stock) + borrowedOut);
        changed = true;
    });
    return changed;
}
// [Data Barang › Persetujuan Perubahan Stok] Tambah/kurangi unit sesuai perubahan stok
function adjustUnitsForStock(db, item, delta) {
    if (delta > 0) appendUnits(item, delta);
    if (delta < 0) {
        const removable = new Set(availableUnits(db, item).sort((a, b) => compareUnits(b, a)).slice(0, -delta).map(u => u.no));
        item.units = item.units.filter(u => !removable.has(u.no));
    }
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Tentukan unit: pilihan manual, sisanya otomatis sesuai prioritas
function assignLoanUnits(db, item, qty, { selected = [], status = '', order = '', exclude = new Set() }) {
    const available = availableUnits(db, item, exclude);
    const availableNos = new Set(available.map(u => u.no));
    if (selected.length > qty) return { ok: false, msg: `Unit yang dipilih untuk "${item.name}" melebihi jumlah peminjaman.` };
    if (selected.some(no => !availableNos.has(no))) return { ok: false, msg: `Ada unit pilihan "${item.name}" yang sudah tidak tersedia, pilih ulang.` };
    const remaining = qty - selected.length;
    if (remaining > 0 && (!status || !order)) return { ok: false, msg: `Isi prioritas status dan urutan untuk "${item.name}".` };
    const rest = available.filter(u => !selected.includes(u.no))
        .sort((a, b) => ((b.status === status) - (a.status === status)) || (order === 'desc' ? compareUnits(b, a) : compareUnits(a, b)));
    if (rest.length < remaining) return { ok: false, msg: `Unit "${item.name}" yang tersedia tidak mencukupi.` };
    const nos = [...selected, ...rest.slice(0, remaining).map(u => u.no)].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    return { ok: true, nos };
}

// ======================================================================
// HALAMAN: DATA BARANG
// ======================================================================
// [Data Barang › Filter] Daftar kategori unik untuk filter dan saran form
function itemCategories() {
    return [...new Set(getDB().items.map(i => (i.category || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}
// [Data Barang › Tabel] Barang sesuai filter kategori dan pencarian
function filteredItems() {
    const F = filterState('items');
    return getDB().items.filter(i => (!F.cat || (i.category || '').trim() === F.cat)
        && queryMatches(F.q, [i.name, i.id, i.rack, i.location, i.electronicCode]));
}
// [Data Barang › Card] Peta ID barang ke pengajuan perubahan yang sedang menunggu
function pendingItemMap() {
    const map = {};
    getDB().itemChanges.filter(c => c.status === 'pending').forEach(c => { map[c.itemId] = c; });
    return map;
}

// [Data Barang › Card › Menu titik tiga] Detail unit untuk semua; Admin: Edit dan Hapus (lewat persetujuan Manajemen)
function itemMenuOptions(item, canEdit, pendingChange) {
    const menu = [{ label: 'Detail', action: `openItemUnits('${item.id}')` }];
    if (!canEdit) return menu;
    if (pendingChange) return [...menu, { label: 'Lihat Pengajuan', action: `openItemDetail('${item.id}')` }];
    if (hasRole('admin')) {
        return [...menu, { label: 'Edit', action: `openItemDetail('${item.id}')` },
            { label: 'Hapus', action: `requestItemDelete('${item.id}')`, danger: true }];
    }
    return [...menu, { label: 'Info Barang', action: `openItemDetail('${item.id}')` }];
}

// [Data Barang › Card] Satu baris barang: nama + ID, jumlah + satuan, titik tiga, lalu kategori / lokasi / rak / status
function itemCard(it, canEdit, pending) {
    const change = pending[it.id];
    let status;
    if (it.isConsumable && it.stock <= 0) status = '<span class="ic-low">Habis Terpakai</span>';
    else if (it.stock <= it.minStock) status = '<span class="ic-low">Stok Menipis</span>';
    else status = '<span class="ic-ok">Tersedia</span>';
    const tags = [];
    if (it.electronicType) tags.push(`<span class="badge badge-info">${it.electronicType === 'alat_kerja' ? 'Alat Kerja' : 'Alat Lain'}${it.electronicCode ? ' &middot; ' + escapeHtml(it.electronicCode) : ''}</span>`);
    if (it.isConsumable) tags.push('<span class="badge badge-warning">ATK</span>');
    if (change) tags.push(`<span class="badge badge-pink">Menunggu persetujuan ${change.type === 'delete' ? 'hapus' : 'edit'}</span>`);
    const parts = [escapeHtml(it.category || '-'), escapeHtml(it.location || '-'), escapeHtml(it.rack || '-'), status];
    return `<div class="ic">
        <div><div class="ic-name">${escapeHtml(it.name)}</div><div class="ic-id">${escapeHtml(it.id)}</div></div>
        <div class="ic-qty">${it.stock} ${escapeHtml(it.unit || '')}</div>
        <div class="ic-menu">${kebabMenu(itemMenuOptions(it, canEdit, change))}</div>
        <div class="ic-sub">${parts.join('<span class="dot">&bull;</span>')}${tags.length ? '<span class="dot">&bull;</span>' + tags.join(' ') : ''}</div>
    </div>`;
}

// [Data Barang, Dashboard › Card] Satu panel berisi daftar barang
function itemPanelHtml(items, canEdit, pending, emptyText) {
    return items.length
        ? `<div class="rc-list rc-panel">${items.map(it => itemCard(it, canEdit, pending)).join('')}</div>`
        : `<div class="rc-empty"><i data-lucide="inbox"></i><div>${emptyText}</div></div>`;
}

// [Data Barang] Header, filter, dan daftar kartu barang
function renderItemsPage() {
    const canEdit = hasRole(...ROLE_ADM);
    const categories = itemCategories().map(c => [c, c]);
    const rows = filteredItems();
    return `
    <div class="page-header">
        <div><p>Kelola data barang, stok, lokasi, dan rak penyimpanan.</p></div>
        ${canEdit ? `<button class="btn btn-primary" onclick="openItemForm()"><i data-lucide="plus"></i>Tambah Barang</button>` : ''}
    </div>
    <div class="filter-bar rv-filter">
        <input type="text" data-k="q" placeholder="Cari nama / ID / rak..." value="${escapeHtml(filterState('items').q)}" oninput="setFilter('items','q',this.value)">
        ${filterSelect('items', 'cat', categories, 'Semua kategori')}
        <button class="btn btn-secondary btn-sm" onclick="resetFilter('items')">Reset</button>
    </div>
    ${itemPanelHtml(rows, canEdit, pendingItemMap(), 'Tidak ada barang yang cocok.')}`;
}

// [Data Barang › Form] Form tambah barang atau ajukan edit (Admin)
function openItemForm(itemId) {
    if (itemId && !hasRole('admin')) { toast('Hanya Admin yang dapat mengajukan perubahan barang.', 'danger'); return; }
    const item = itemId ? getDB().items.find(i => i.id === itemId) : null;
    const v = (field, fallback = '') => item ? escapeHtml(item[field] === undefined ? fallback : item[field]) : fallback;
    openModal(item ? 'Edit Barang' : 'Tambah Barang Baru', `
        <form id="item-form" onsubmit="submitItemForm(event, '${itemId || ''}')">
            <div class="form-group"><label>ID Barang</label>
                <input type="text" id="f-id" value="${v('id')}" placeholder="Kosongkan untuk dibuat otomatis (cth: AK0019)" ${item ? 'required' : ''} autocomplete="off">
                <small class="text-muted">${item ? 'Mengubah ID ikut memperbarui peminjaman, rusak/MT, hilang, pembelian, dan ATK yang memakai ID lama.' : 'Huruf, angka, titik, strip, atau garis bawah. Harus unik.'}</small></div>
            <div class="form-group"><label>Nama Barang</label><input type="text" id="f-name" value="${v('name')}" required></div>
            <div class="form-row">
                <div class="form-group"><label>Kategori</label><input type="text" id="f-category" list="category-options" value="${v('category')}">
                    <datalist id="category-options">${itemCategories().map(c => `<option value="${escapeHtml(c)}"></option>`).join('')}</datalist></div>
                <div class="form-group"><label>Satuan</label><input type="text" id="f-unit" placeholder="pcs / unit / roll" value="${v('unit')}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Stok Saat Ini</label><input type="number" id="f-stock" min="${item ? item.stock : 0}" value="${item ? item.stock : 0}" required
                    ${item ? `onchange="if (Number(this.value) < ${item.stock}) { this.value = ${item.stock}; toast('Stok tidak bisa dikurangi di sini. Hapus unit lewat Detail Unit › Mode Hapus.', 'warning'); }"` : ''}>
                    ${item ? '<small class="text-muted">Stok hanya bisa ditambah. Untuk mengurangi, hapus unit di Detail Unit.</small>' : ''}</div>
                <div class="form-group"><label>Stok Minimum</label><input type="number" id="f-minstock" min="0" value="${item ? item.minStock : 1}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Lokasi (Gudang)</label><input type="text" id="f-location" placeholder="cth: Gudang A" value="${v('location')}" required></div>
                <div class="form-group"><label>Rak</label><input type="text" id="f-rack" placeholder="cth: Rak 2-B" value="${v('rack')}" required></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Tipe Elektronik (khusus kategori Elektronik)</label>
                    <select id="f-electype" onchange="toggleElecCodeField()">
                        <option value="" ${!item || !item.electronicType ? 'selected' : ''}>- Bukan Elektronik / Tidak Berlaku -</option>
                        <option value="alat_kerja" ${item && item.electronicType === 'alat_kerja' ? 'selected' : ''}>Alat Kerja (kode khusus)</option>
                        <option value="alat_lain" ${item && item.electronicType === 'alat_lain' ? 'selected' : ''}>Alat Lain (kode khusus)</option>
                    </select></div>
                <div class="form-group" id="f-eleccode-wrap" style="${item && item.electronicType ? '' : 'display:none;'}">
                    <label>Kode Khusus Elektronik</label>
                    <div style="display:flex;gap:6px;">
                        <input type="text" id="f-eleccode" placeholder="cth: AK-001" value="${v('electronicCode')}" style="flex:1;">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="generateElecCode()">Generate</button>
                    </div></div>
            </div>
            <div class="form-row"><div class="form-group">
                <label><input type="checkbox" id="f-consumable" ${item && item.isConsumable ? 'checked' : ''}> Barang Habis Pakai / ATK</label>
                <p class="text-muted" style="margin-top:4px;">Aktifkan untuk barang seperti lakban, dll. yang bisa dilaporkan "Habis Pakai" dan berpotensi berstatus "Habis Terpakai".</p>
            </div></div>
            ${item ? '<p class="text-muted">Perubahan baru berlaku setelah disetujui Manajemen. Kolom yang diubah diberi tanda.</p>' : ''}
            <button type="submit" class="btn btn-primary btn-block">${item ? 'Ajukan Perubahan' : 'Simpan'}</button>
            ${item ? `<button type="button" class="btn btn-danger btn-block" style="margin-top:8px" onclick="requestItemDelete('${itemId}')">Ajukan Hapus Barang</button>` : ''}
        </form>`);
    if (item) markChangedFields(item);
}

// [Data Barang › Form] Tampilkan kode elektronik hanya bila tipe dipilih
function toggleElecCodeField(prefix = 'f') {
    document.getElementById(`${prefix}-eleccode-wrap`).style.display = document.getElementById(`${prefix}-electype`).value ? '' : 'none';
}

// [Data Barang › Form] Buat kode elektronik otomatis (AK-xxx / AL-xxx)
function generateElecCode(prefix = 'f', offset = 0) {
    const type = document.getElementById(`${prefix}-electype`).value;
    if (!type) { toast('Pilih tipe elektronik dahulu.', 'warning'); return; }
    const codePrefix = type === 'alat_kerja' ? 'AK' : 'AL';
    const count = getDB().items.filter(i => i.electronicType === type).length + offset + 1;
    document.getElementById(`${prefix}-eleccode`).value = `${codePrefix}-${String(count).padStart(3, '0')}`;
}

// [Data Barang › Pengajuan Perubahan] Kolom barang yang diperbandingkan saat diajukan
const ITEM_FIELDS = [
    { key: 'id', label: 'ID Barang' }, { key: 'name', label: 'Nama Barang' }, { key: 'category', label: 'Kategori' },
    { key: 'unit', label: 'Satuan' }, { key: 'stock', label: 'Stok Saat Ini' }, { key: 'minStock', label: 'Stok Minimum' },
    { key: 'location', label: 'Lokasi (Gudang)' }, { key: 'rack', label: 'Rak' },
    { key: 'electronicType', label: 'Tipe Elektronik' }, { key: 'electronicCode', label: 'Kode Elektronik' },
    { key: 'isConsumable', label: 'Barang Habis Pakai / ATK' }, { key: 'units', label: 'Detail Unit' }
];
const ELECTRONIC_TYPE_LABEL = { alat_kerja: 'Alat Kerja', alat_lain: 'Alat Lain' };

// [Data Barang › Pengajuan Perubahan] Teks nilai kolom untuk tampilan
function itemFieldText(key, value) {
    if (key === 'units') return unitSummaryText(value);
    if (key === 'isConsumable') return value ? 'Ya' : 'Tidak';
    if (key === 'electronicType') return ELECTRONIC_TYPE_LABEL[value] || '-';
    return value === undefined || value === null || value === '' ? '-' : String(value);
}
// [Data Barang › Pengajuan Perubahan] Nilai pembanding untuk mendeteksi kolom yang berubah
const itemFieldSignature = (key, value) => key === 'units' ? JSON.stringify((value || []).map(unitLine)) : itemFieldText(key, value);
// [Data Barang › Pengajuan Perubahan] Daftar unit yang berubah (sebelum dan sesudah)
function unitsDiffText(beforeUnits, afterUnits) {
    const beforeByNo = new Map((beforeUnits || []).map(u => [u.no, u]));
    const afterNos = new Set((afterUnits || []).map(u => u.no));
    const changed = (afterUnits || []).filter(u => unitLine(beforeByNo.get(u.no)) !== unitLine(u));
    const removed = (beforeUnits || []).filter(u => !afterNos.has(u.no));
    return {
        before: [...changed.map(u => unitLine(beforeByNo.get(u.no))), ...removed.map(unitLine)].join('\n'),
        after: [...changed.map(unitLine), ...removed.map(u => `${u.no} · DIHAPUS`)].join('\n')
    };
}
// [Data Barang › Pengajuan Perubahan] Salinan data barang sebelum diubah
function itemSnapshot(item) {
    const snapshot = {};
    ITEM_FIELDS.forEach(f => { snapshot[f.key] = f.key === 'units' ? cloneUnits(item.units) : item[f.key]; });
    return snapshot;
}
// [Data Barang › Pengajuan Perubahan] Pengajuan yang sedang menunggu untuk sebuah barang
const pendingItemChange = (db, itemId) => db.itemChanges.find(c => c.itemId === itemId && c.status === 'pending');

// [Data Barang › Menu titik tiga › Edit] Buka form edit, pengajuan pending, atau info barang (Manajemen)
function openItemDetail(itemId) {
    const db = getDB(), item = db.items.find(i => i.id === itemId);
    if (!item) return;
    const change = pendingItemChange(db, itemId);
    if (change) return showItemChange(change.id);
    if (hasRole('admin')) return openItemForm(itemId);
    openModal('Detail Barang', `${kvListHtml(ITEM_FIELDS.map(f => [f.label, itemFieldText(f.key, item[f.key])]))}
        <p class="text-muted">Belum ada pengajuan perubahan untuk barang ini.</p>
        <div class="modal-actions-stack"><button class="btn btn-secondary" onclick="closeModal()">Kembali</button></div>`);
}

// [Data Barang › Form edit] Sorot kolom yang sudah berbeda dari data asli
function markChangedFields(item) {
    const originals = {
        'f-id': item.id, 'f-name': item.name, 'f-category': item.category || '', 'f-unit': item.unit || '',
        'f-stock': item.stock, 'f-minstock': item.minStock, 'f-location': item.location || '', 'f-rack': item.rack || '',
        'f-electype': item.electronicType || '', 'f-eleccode': item.electronicCode || ''
    };
    Object.entries(originals).forEach(([id, original]) => {
        const el = document.getElementById(id);
        const check = () => el.classList.toggle('field-changed', el.value.trim() !== String(original));
        el.addEventListener('input', check);
        el.addEventListener('change', check);
    });
    const consumable = document.getElementById('f-consumable');
    consumable.addEventListener('change', () => consumable.parentElement.classList.toggle('field-changed', consumable.checked !== !!item.isConsumable));
}

// [Data Barang › Pengajuan Perubahan] Admin mengajukan edit (menunggu Manajemen)
function requestItemEdit(db, before, after) {
    const changedKeys = ITEM_FIELDS.filter(f => itemFieldSignature(f.key, before[f.key]) !== itemFieldSignature(f.key, after[f.key])).map(f => f.key);
    if (!changedKeys.length) { toast('Tidak ada data yang diubah.', 'warning'); return false; }
    db.itemChanges.push({
        id: uid('chg'), type: 'edit', itemId: before.id, itemName: before.name, before: itemSnapshot(before), after, changedKeys,
        requestedBy: currentUser().name, date: todayStr(), status: 'pending'
    });
    return true;
}

// [Data Barang › Pengajuan Perubahan] Admin mengajukan penghapusan barang
function requestItemDelete(itemId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB(), item = db.items.find(i => i.id === itemId);
    if (!item || pendingItemChange(db, itemId)) return;
    if (!confirm(`Ajukan penghapusan "${item.name}"? Barang baru terhapus setelah disetujui Manajemen.`)) return;
    db.itemChanges.push({
        id: uid('chg'), type: 'delete', itemId, itemName: item.name, before: itemSnapshot(item), after: null, changedKeys: [],
        requestedBy: currentUser().name, date: todayStr(), status: 'pending'
    });
    saveDB(db);
    closeModal();
    toast('Pengajuan hapus barang dikirim, menunggu persetujuan Manajemen.', 'warning');
    renderPage('items');
}

// [Data Barang › Pengajuan Perubahan] Rincian pengajuan; Manajemen Setuju/Tolak
function showItemChange(changeId) {
    const db = getDB(), ch = db.itemChanges.find(c => c.id === changeId);
    if (!ch) return;
    const isDelete = ch.type === 'delete';
    const rows = ITEM_FIELDS.map(f => {
        let before = itemFieldText(f.key, ch.before[f.key]);
        let after = isDelete ? '' : itemFieldText(f.key, ch.after[f.key]);
        const changed = !isDelete && ch.changedKeys.includes(f.key);
        if (changed && f.key === 'units') ({ before, after } = unitsDiffText(ch.before.units, ch.after.units));
        return `<div class="chg${changed ? ' changed' : ''}">
            <div class="chg-label">${escapeHtml(f.label)}${changed ? ' <span class="badge badge-warning">Diubah</span>' : ''}</div>
            <div class="chg-cols"><div><small>${isDelete ? 'Data' : 'Sebelum'}</small>${escapeHtml(before) || '-'}</div>
                ${isDelete ? '' : `<div><small>Sesudah</small>${escapeHtml(after) || '-'}</div>`}</div></div>`;
    }).join('');
    const decide = hasRole('manajemen') && ch.status === 'pending'
        ? `<div class="modal-actions-row"><button class="btn btn-success" onclick="decideItemChange('${ch.id}', true)">Setuju</button>
           <button class="btn btn-danger" onclick="decideItemChange('${ch.id}', false)">Tolak</button></div>` : '';
    openModal(isDelete ? 'Pengajuan Hapus Barang' : 'Pengajuan Perubahan Barang', `
        <p class="text-muted">Diajukan oleh <strong>${escapeHtml(ch.requestedBy)}</strong> pada ${fmtDate(ch.date)} ·
            <span class="badge badge-warning">Menunggu persetujuan Manajemen</span></p>
        ${isDelete ? '<p><strong>Barang ini diajukan untuk dihapus.</strong></p>' : ''}
        <div class="chg-list">${rows}</div>
        <div class="modal-actions-stack">${decide}<button class="btn btn-secondary" onclick="closeModal()">Kembali</button></div>`);
}

// [Data Barang › Pengajuan Perubahan] Manajemen menyetujui (data berubah) atau menolak
function decideItemChange(changeId, approve) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB(), ch = db.itemChanges.find(c => c.id === changeId);
    if (!ch || ch.status !== 'pending') return;
    if (approve) {
        if (ch.type === 'delete') {
            db.items = db.items.filter(i => i.id !== ch.itemId);
        } else {
            const index = db.items.findIndex(i => i.id === ch.itemId);
            if (index < 0) { toast('Barang sudah tidak ada.', 'danger'); return; }
            if (ch.after.id !== ch.itemId) {
                const error = validateItemId(db, ch.after.id, ch.itemId);
                if (error) { toast(error, 'danger'); return; }
                renameItemId(db, ch.itemId, ch.after.id);
            }
            // Unit yang dihapus harus masih berstatus tersedia (belum dipinjam / rusak / hilang) saat disetujui
            if (ch.changedKeys.includes('units')) {
                const keep = new Set(ch.after.units.map(u => u.no)), free = new Set(availableUnits(db, db.items[index]).map(u => u.no));
                const busy = db.items[index].units.filter(u => !keep.has(u.no) && !free.has(u.no)).map(u => u.no);
                if (busy.length) { toast(`Unit ${busy.join(', ')} sedang dipinjam / rusak / hilang, tidak bisa dihapus. Tolak pengajuan ini.`, 'danger'); return; }
            }
            const changes = Object.fromEntries(ch.changedKeys.map(key => [key, ch.after[key]]));
            const stockDelta = ch.changedKeys.includes('stock') ? ch.after.stock - db.items[index].stock : 0;
            db.items[index] = { ...db.items[index], ...changes };
            if (!ch.changedKeys.includes('units')) adjustUnitsForStock(db, db.items[index], stockDelta);
            ch.itemId = ch.after.id;
        }
    }
    ch.status = approve ? 'disetujui' : 'ditolak';
    if (ch.before) delete ch.before.units;
    if (ch.after) delete ch.after.units;
    ch.decidedBy = currentUser().name;
    ch.decidedDate = todayStr();
    saveDB(db);
    closeModal();
    toast(approve ? 'Pengajuan disetujui, data barang diperbarui.' : 'Pengajuan ditolak, data barang tidak berubah.', approve ? 'success' : 'warning');
    renderPage('items');
}

// [Data Barang › Menu titik tiga › Detail] Daftar unit barang (nomor, status, harga, catatan); Admin bisa mengajukan perubahan
function openItemUnits(itemId) {
    const db = getDB(), item = db.items.find(i => i.id === itemId);
    if (!item) return;
    const occupied = occupiedUnitNos(db, itemId), blocked = blockedUnitNos(db, itemId), pending = pendingItemChange(db, itemId);
    const editable = hasRole('admin') && !pending;
    const statusSelect = u => `<select class="unit-status">${Object.entries(UNIT_STATUS).map(([value, label]) =>
        `<option value="${value}" ${u.status === value ? 'selected' : ''}>${label}</option>`).join('')}</select>`;
    const cards = (item.units || []).map(u => `<div class="uc" onclick="unitCardClick(event, this)" data-no="${u.no}" data-st="${u.status === 'second' ? 'second' : 'new'}" data-av="${occupied.has(u.no) ? 'dipinjam' : blocked.has(u.no) ? 'rusak' : 'tersedia'}">
        <div class="uc-top"><span class="uc-id"><input type="checkbox" class="uc-del" ${occupied.has(u.no) || blocked.has(u.no) ? 'disabled title="Unit dipinjam / rusak / hilang tidak bisa dihapus"' : ''} onchange="updateUnitDeleteBar()"><span class="rc-chip">No ${u.no}</span></span>
            ${occupied.has(u.no) ? '<span class="badge badge-info">Dipinjam</span>' : blocked.has(u.no) ? '<span class="badge badge-danger">Rusak / Hilang</span>' : '<span class="badge badge-success">Tersedia</span>'}</div>
        <div class="uc-sum"></div>
        <div class="uc-fields">
            <div class="uc-field"><span>Status</span>${editable ? statusSelect(u) : unitStatusBadge(u.status)}</div>
            <div class="uc-field"><span>Harga</span>${editable ? `<input type="number" class="unit-price" min="0" value="${u.price ?? ''}" placeholder="Rp">` : escapeHtml(unitPriceText(u.price))}</div>
            <div class="uc-field uc-wide"><span>Catatan</span>${editable ? `<input type="text" class="unit-note" value="${escapeHtml(u.note || '')}" placeholder="Wajib bila Second">` : escapeHtml(u.note || '-')}</div>
        </div></div>`).join('');
    openModal(`Detail Unit: ${escapeHtml(item.name)}`, `
        <div class="uc-head"><p class="text-muted">${escapeHtml(item.id)} · ${unitSummaryText(item.units)}</p>
            ${editable && (item.units || []).length ? `<button type="button" class="btn btn-secondary btn-sm" id="uc-del-toggle" onclick="toggleUnitDeleteMode()">Mode Hapus</button>` : ''}</div>
        ${pending ? `<p><span class="badge badge-warning">Ada pengajuan menunggu persetujuan Manajemen</span>
            <button class="btn btn-secondary btn-sm" onclick="showItemChange('${pending.id}')">Lihat Pengajuan</button></p>` : ''}
        ${(item.units || []).length > 5 ? `<div class="filter-bar uc-filter">
            <input type="text" id="uf-q" placeholder="Cari nomor / harga / catatan..." oninput="filterItemUnits()">
            <select id="uf-st" onchange="filterItemUnits()"><option value="">Semua status</option><option value="new">New</option><option value="second">Second</option></select>
            <select id="uf-av" onchange="filterItemUnits()"><option value="">Semua kondisi</option><option value="tersedia">Tersedia</option><option value="dipinjam">Dipinjam</option><option value="rusak">Rusak / Hilang</option></select>
            <select id="uf-ord" onchange="filterItemUnits()"><option value="asc">Nomor terkecil</option><option value="desc">Nomor terbesar</option></select>
        </div><div class="uc-count text-muted" id="uf-count"></div>` : ''}
        <div class="uc-list" id="unit-edit-list">${cards || '<div class="rc-empty">Belum ada unit.</div>'}</div>
        ${editable ? `<div id="uc-save-wrap"><p class="text-muted">Perubahan diajukan ke Manajemen. Unit berstatus Second wajib diberi catatan.</p>
            <button class="btn btn-primary btn-block" onclick="submitUnitEdits('${itemId}')">Ajukan Perubahan</button></div>
            <div id="uc-del-bar" class="uc-del-bar hidden">
                <div class="uc-del-info"><b id="uc-del-n">0</b> unit dipilih · stok jadi <b id="uc-del-stock">${item.stock}</b>
                    <span class="uc-del-links"><a href="#" onclick="unitDeleteSelect(true); return false;">Pilih semua yang tampil</a><a href="#" onclick="unitDeleteSelect(false); return false;">Kosongkan</a></span></div>
                <button type="button" class="btn btn-danger btn-block" id="uc-del-go" onclick="submitUnitEdits('${itemId}', true)" disabled>Ajukan Hapus Unit</button>
                <small class="text-muted">Hanya unit yang tersedia yang bisa dihapus. Stok berkurang setelah Manajemen menyetujui.</small></div>` : ''}
        <div class="modal-actions-stack"><button class="btn btn-secondary" onclick="closeModal()">Tutup</button></div>`);
    if (document.getElementById('uf-q')) filterItemUnits();
}
// [Data Barang › Detail Unit] Saring dan urutkan kartu unit tanpa menggambar ulang (isian yang sedang diedit tidak hilang)
function filterItemUnits() {
    const q = (document.getElementById('uf-q').value || '').trim().toLowerCase(), st = document.getElementById('uf-st').value;
    const av = document.getElementById('uf-av').value, desc = document.getElementById('uf-ord').value === 'desc';
    const rows = [...document.querySelectorAll('#unit-edit-list .uc[data-no]')];
    let shown = 0;
    rows.forEach((row, i) => {
        // Nilai sekarang tiap kolom: dari isian bila Admin sedang mengedit, dari teks kartu bila hanya lihat
        const fields = [...row.querySelectorAll('.uc-field')].map(f => { const el = f.querySelector('select, input'); return el ? el.value : f.textContent.replace(f.querySelector('span').textContent, '').trim(); });
        const stEl = row.querySelector('.unit-status'), curSt = stEl ? stEl.value : row.dataset.st;
        const priceEl = row.querySelector('.unit-price'), priceText = priceEl ? (priceEl.value !== '' ? unitPriceText(Number(priceEl.value)) + ' ' + priceEl.value : '') : fields[1];
        const text = [row.dataset.no, unitStatusLabel(curSt), priceText, fields[2]].join(' ').toLowerCase();
        const ok = (!st || curSt === st) && (!av || row.dataset.av === av) && (!q || text.includes(q));
        row.style.display = ok ? '' : 'none';
        row.style.order = desc ? rows.length - i : i;
        if (ok) shown++;
    });
    const info = document.getElementById('uf-count');
    if (info) info.textContent = `${shown} dari ${rows.length} unit`;
}
// [Data Barang › Detail Unit › Mode Hapus] Nyalakan/matikan mode pilih-banyak untuk menghapus unit
function toggleUnitDeleteMode() {
    const list = document.getElementById('unit-edit-list'), on = !list.classList.contains('del-mode');
    list.classList.toggle('del-mode', on);
    document.getElementById('uc-save-wrap').classList.toggle('hidden', on);
    document.getElementById('uc-del-bar').classList.toggle('hidden', !on);
    const btn = document.getElementById('uc-del-toggle');
    btn.textContent = on ? 'Selesai' : 'Mode Hapus';
    btn.classList.toggle('btn-danger', on); btn.classList.toggle('btn-secondary', !on);
    list.querySelectorAll('.uc').forEach(row => {
        const val = sel => { const el = row.querySelector(sel); return el ? el.value : ''; };
        const st = val('.unit-status') || row.dataset.st, price = val('.unit-price'), note = val('.unit-note');
        row.querySelector('.uc-sum').textContent = [unitStatusLabel(st), price !== '' ? unitPriceText(Number(price)) : (row.querySelector('.unit-price') ? '-' : ''), note || 'Tanpa catatan'].filter(Boolean).join(' · ');
        if (!on) row.querySelector('.uc-del').checked = false;
    });
    updateUnitDeleteBar();
}
// [Data Barang › Detail Unit › Mode Hapus] Klik di mana saja pada kartu = centang unit (saat Mode Hapus)
function unitCardClick(ev, row) {
    if (!row.parentElement.classList.contains('del-mode') || ev.target.closest('input, select, a')) return;
    const chk = row.querySelector('.uc-del');
    if (chk && !chk.disabled) { chk.checked = !chk.checked; updateUnitDeleteBar(); }
}
// [Data Barang › Detail Unit › Mode Hapus] Pilih semua unit yang sedang tampil (sesuai filter) atau kosongkan
function unitDeleteSelect(all) {
    document.querySelectorAll('#unit-edit-list .uc').forEach(row => {
        const chk = row.querySelector('.uc-del');
        if (chk && !chk.disabled && (!all || row.style.display !== 'none')) chk.checked = all;
    });
    updateUnitDeleteBar();
}
// [Data Barang › Detail Unit › Mode Hapus] Hitung unit terpilih dan stok sesudah dihapus
function updateUnitDeleteBar() {
    const rows = [...document.querySelectorAll('#unit-edit-list .uc')], n = rows.filter(r => r.querySelector('.uc-del').checked).length;
    rows.forEach(r => r.classList.toggle('del-picked', r.querySelector('.uc-del').checked));
    const count = document.getElementById('uc-del-n'); if (!count) return;
    count.textContent = n;
    const itemId = document.querySelector('#uc-del-go').getAttribute('onclick').match(/'([^']+)'/)[1], item = getDB().items.find(i => i.id === itemId);
    document.getElementById('uc-del-stock').textContent = item ? item.stock - n : '';
    document.getElementById('uc-del-go').disabled = n === 0;
    document.getElementById('uc-del-go').textContent = n ? `Ajukan Hapus ${n} Unit` : 'Ajukan Hapus Unit';
}
// [Data Barang › Detail Unit] Admin mengajukan perubahan data unit, atau (deleting) penghapusan unit terpilih
function submitUnitEdits(itemId, deleting = false) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB(), before = db.items.find(i => i.id === itemId);
    if (!before || pendingItemChange(db, itemId)) return;
    const units = [], removed = [];
    for (const row of document.querySelectorAll('#unit-edit-list .uc[data-no]')) {
        if (deleting && row.querySelector('.uc-del').checked) { removed.push(row.dataset.no); continue; }
        const status = row.querySelector('.unit-status').value;
        const price = row.querySelector('.unit-price').value.trim();
        const note = row.querySelector('.unit-note').value.trim();
        if (status === 'second' && !note) { toast(`Unit ${row.dataset.no} berstatus Second, catatan wajib diisi.`, 'danger'); return; }
        const unit = { no: row.dataset.no, status };
        if (price !== '') unit.price = Number(price);
        if (note) unit.note = note;
        units.push(unit);
    }
    if (deleting) {
        if (!removed.length) { toast('Pilih unit yang akan dihapus.', 'warning'); return; }
        if (!confirm(`Ajukan penghapusan ${removed.length} unit (${removed.join(', ')})?\nStok ${before.name} berkurang ${removed.length} setelah disetujui Manajemen.`)) return;
    }
    if (!requestItemEdit(db, before, { ...itemSnapshot(before), units, ...(deleting ? { stock: before.stock - removed.length } : {}) })) return;
    saveDB(db);
    closeModal();
    toast(deleting ? `Pengajuan hapus ${removed.length} unit dikirim, menunggu persetujuan Manajemen.` : 'Perubahan detail unit diajukan, menunggu persetujuan Manajemen.', 'warning');
    renderPage('items');
}

// [Data Barang › Form] Validasi format dan keunikan ID barang
function validateItemId(db, id, exceptId) {
    if (!/^[A-Za-z0-9._-]+$/.test(id)) return 'ID hanya boleh berisi huruf, angka, titik, strip, dan garis bawah (tanpa spasi).';
    if (db.items.some(i => i.id !== exceptId && i.id.toLowerCase() === id.toLowerCase())) return `ID "${id}" sudah dipakai barang lain.`;
    return '';
}

// [Data Barang › Pengajuan Perubahan] Perbarui ID barang di semua catatan saat ID diganti
function renameItemId(db, oldId, newId) {
    ['loans', 'damages', 'lost', 'purchases', 'consumables'].forEach(collection => {
        db[collection].forEach(record => { if (record.itemId === oldId) record.itemId = newId; });
    });
}

// [Data Barang › Form] Simpan barang baru atau ajukan perubahan barang
function submitItemForm(e, itemId) {
    e.preventDefault();
    const db = getDB();
    const data = {
        name: fieldValue('f-name'), category: fieldValue('f-category'), unit: fieldValue('f-unit'),
        stock: Number(fieldValue('f-stock')), minStock: Number(fieldValue('f-minstock')),
        location: fieldValue('f-location'), rack: fieldValue('f-rack'),
        electronicType: fieldValue('f-electype'), electronicCode: fieldValue('f-eleccode'),
        isConsumable: document.getElementById('f-consumable').checked
    };
    const newId = fieldValue('f-id');
    if (itemId) {
        const before = db.items.find(i => i.id === itemId);
        if (!before) return;
        if (!newId) { toast('ID barang tidak boleh kosong.', 'danger'); return; }
        if (pendingItemChange(db, itemId)) { toast('Barang ini masih punya pengajuan yang menunggu persetujuan.', 'warning'); return; }
        if (!(data.stock >= before.stock)) { toast('Stok tidak bisa dikurangi di form edit. Hapus unit lewat Detail Unit › Mode Hapus.', 'danger'); return; }
        const error = newId !== itemId ? validateItemId(db, newId, itemId) : '';
        if (error) { toast(error, 'danger'); return; }
        if (!requestItemEdit(db, before, { ...data, id: newId, units: cloneUnits(before.units) })) return;
        saveDB(db);
        closeModal();
        toast('Perubahan diajukan, menunggu persetujuan Manajemen.', 'warning');
    } else {
        const error = newId ? validateItemId(db, newId, '') : '';
        if (error) { toast(error, 'danger'); return; }
        db.items.push({ id: newId || uid('itm'), ...data, units: createUnits(1, data.stock) });
        saveDB(db);
        closeModal();
        toast('Barang baru berhasil ditambahkan.');
    }
    renderPage('items');
    renderSidebar();
}

// ======================================================================
// HALAMAN: PEMINJAMAN & PENGEMBALIAN (kerangka dan tab)
// ======================================================================
// [Peminjaman] Tab aktif halaman Peminjaman
let loanTab = 'pinjam';

// [Peminjaman] Tab: Ajukan Peminjaman, Peminjaman Event, Menunggu Persetujuan, Sedang Dipinjam, Riwayat Penolakan
function renderLoansPage() {
    const db = getDB();
    const approvalCount = db.loans.filter(l => l.status === 'menunggu_admin').length;
    return `
    <div class="tabs">
        <button class="tab-btn ${loanTab === 'pinjam' ? 'active' : ''}" onclick="switchLoanTab('pinjam')">Ajukan Peminjaman</button>
        <button class="tab-btn ${loanTab === 'event' ? 'active' : ''}" onclick="switchLoanTab('event')">Peminjaman Event</button>
        <button class="tab-btn ${loanTab === 'persetujuan' ? 'active' : ''}" onclick="switchLoanTab('persetujuan')">Menunggu Persetujuan${approvalCount ? ` (${approvalCount})` : ''}</button>
        <button class="tab-btn ${loanTab === 'aktif' ? 'active' : ''}" onclick="switchLoanTab('aktif')">Sedang Dipinjam</button>
        <button class="tab-btn ${loanTab === 'riwayat' ? 'active' : ''}" onclick="switchLoanTab('riwayat')">Riwayat Penolakan</button>
    </div>
    <div id="loans-tab-content">${renderLoanTabContent()}</div>`;
}

// [Pengembalian] Tab aktif halaman Pengembalian
let returnTab = 'persetujuan';
// [Pengembalian] Ganti tab Pengembalian
function switchReturnTab(tab) { returnTab = tab; renderPage('returns'); }
// [Pengembalian] Tab: Menunggu Persetujuan, Riwayat Reguler, Riwayat Event
function renderReturnsPage() {
    const db = getDB();
    const adminCount = db.loans.filter(l => l.status === 'menunggu_admin_pengembalian').length;
    const manajemenCount = db.loans.filter(l => l.status === 'menunggu_manajemen_pengembalian').length;
    return `
    <div class="tabs">
        <button class="tab-btn ${returnTab === 'persetujuan' ? 'active' : ''}" onclick="switchReturnTab('persetujuan')">Menunggu Persetujuan${(adminCount + manajemenCount) ? ` (${adminCount + manajemenCount})` : ''}</button>
        <button class="tab-btn ${returnTab === 'riwayat' ? 'active' : ''}" onclick="switchReturnTab('riwayat')">Riwayat Reguler</button>
        <button class="tab-btn ${returnTab === 'event' ? 'active' : ''}" onclick="switchReturnTab('event')">Riwayat Event</button>
    </div>
    <div id="returns-tab-content">${renderReturnTabContent()}</div>`;
}

// [Pengembalian] Isi tab Pengembalian yang aktif
function renderReturnTabContent() {
    if (returnTab === 'event') return renderEventHistoryTab();
    if (returnTab === 'riwayat') return renderRegularReturnHistory();
    return renderReturnApprovalTab();
}

// [Peminjaman] Ganti tab Peminjaman
function switchLoanTab(tab) { loanTab = tab; renderPage('loans'); }

// [Peminjaman] Isi tab Peminjaman yang aktif (form reguler, event, atau daftar)
function renderLoanTabContent() {
    const db = getDB();
    if (loanTab === 'pinjam') {
        const options = db.items.filter(i => i.stock > 0);
        loanItemPickCache = options;
        return `
        <div class="table-container">
            <div class="modal-body">
                <form id="loan-form" onsubmit="submitLoanForm(event)">
                    <div class="form-group"><label>Pilih Barang</label>
                        <div class="ev-item-search-wrap">
                            <input type="text" id="loan-item-search" placeholder="${options.length ? 'Cari nama atau ID barang...' : 'Tidak ada barang tersedia'}" autocomplete="off" ${options.length ? '' : 'disabled'}
                                oninput="onLoanItemSearchInput()" onfocus="onLoanItemSearchInput()" onblur="hideLoanItemDropdownDelayed()">
                            <input type="hidden" id="loan-item" value="">
                            <div class="ev-item-dropdown hidden" id="loan-item-dropdown"></div>
                        </div>
                    </div>
                    <div class="form-group">${unitPickHtml('loan-unit-pick')}</div>
                    <div class="form-group"><label>Nama User / PIC Peminjaman (penanggung jawab)</label><input type="text" id="loan-borrower" value="${escapeHtml(currentUser().name)}" required></div>
                    <div class="form-row">
                        <div class="form-group"><label>Tanggal Pinjam</label><input type="date" id="loan-date" value="${todayStr()}" required></div>
                        <div class="form-group"><label>Rencana Kembali</label><input type="date" id="loan-return-plan" required></div>
                    </div>
                    <div class="form-group"><label>Keperluan / Catatan</label><textarea id="loan-notes" placeholder="cth: untuk perbaikan mesin di lokasi X"></textarea></div>
                    <p class="text-muted" style="margin-bottom:12px;">Pengajuan ini akan diproses menunggu persetujuan Admin sebelum barang boleh diambil.</p>
                    <button type="submit" class="btn btn-primary">Ajukan Peminjaman</button>
                </form>
            </div>
        </div>`;
    }
    if (loanTab === 'event') {
        return renderEventLoanForm();
    }
    return renderLoanListTab(db);
}

// [Peminjaman › Tabel] Badge status peminjaman
function loanStatusBadge(status) {
    if (status === 'menunggu_admin') return '<span class="badge badge-warning">Menunggu Admin</span>';
    if (status === 'menunggu_admin_pengembalian') return '<span class="badge badge-warning">Menunggu Admin (Pengembalian)</span>';
    if (status === 'menunggu_manajemen_pengembalian') return '<span class="badge badge-purple">Menunggu Manajemen</span>';
    if (status === 'dipinjam') return '<span class="badge badge-success">Aktif</span>';
    if (status === 'ditolak') return '<span class="badge badge-danger">Ditolak</span>';
    return '-';
}

// [Pengembalian › Tabel & Riwayat] Badge kondisi barang saat dikembalikan
function conditionBadge(cond) {
    if (cond === 'baik') return '<span class="badge badge-success">Baik</span>';
    if (cond === 'rusak') return '<span class="badge badge-danger">Rusak</span>';
    if (cond === 'mt') return '<span class="badge badge-warning">Perlu Maintenance</span>';
    if (cond === 'hilang') return '<span class="badge badge-danger">Hilang</span>';
    if (cond === 'habis_pakai') return '<span class="badge badge-info">Habis Pakai</span>';
    if (cond === 'campuran') return '<span class="badge badge-purple">Beberapa Kendala</span>';
    return '-';
}

// ======================================================================
// PEMINJAMAN › Tab Ajukan Peminjaman (reguler) dan komponen Pilih Unit
// ======================================================================
// [Peminjaman › Ajukan Peminjaman] Barang berstok untuk pencarian
let loanItemPickCache = [];

// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Opsi dropdown prioritas status dan urutan unit
const UNIT_PRIORITY_STATUS = [['new', 'New dulu'], ['second', 'Second dulu']];
const UNIT_PRIORITY_ORDER = [['asc', 'Terkecil dulu'], ['desc', 'Terbesar dulu']];
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Opsi dropdown prioritas
const priorityOptions = (options, placeholder) => `<option value="">${placeholder}</option>`
    + options.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] State modal Pilih Unit yang sedang terbuka
let unitPickerState = null;

// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Baris jumlah: dropdown prioritas, jumlah, tombol Pilih
function unitPickHtml(id, onQtyChange = '') {
    return `<div class="unit-pick" id="${id}" data-item-id="">
        <label class="up-field up-field-qty"><span>Jumlah</span>
            <input type="number" class="up-qty" min="1" value="1" oninput="onUnitQtyInput('${id}'); ${onQtyChange}" required></label>
        <label class="up-field"><span>Prioritas status</span>
            <select class="up-status">${priorityOptions(UNIT_PRIORITY_STATUS, 'Pilih')}</select></label>
        <label class="up-field"><span>Prioritas urutan</span>
            <select class="up-order">${priorityOptions(UNIT_PRIORITY_ORDER, 'Pilih')}</select></label>
        <button type="button" class="btn btn-secondary up-btn" onclick="openUnitPicker('${id}')" disabled><i data-lucide="list-checks"></i>Pilih Unit</button>
        <input type="hidden" class="up-units" value="[]">
        <small class="up-summary"></small>
    </div>`;
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Baca isi baris jumlah (barang, jumlah, unit manual, prioritas)
function unitPickValues(root) {
    return {
        itemId: root.dataset.itemId,
        qty: Number(root.querySelector('.up-qty').value) || 0,
        selected: JSON.parse(root.querySelector('.up-units').value || '[]'),
        status: root.querySelector('.up-status').value,
        order: root.querySelector('.up-order').value
    };
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Prioritas wajib diisi selama unit belum dipilih manual semua
function refreshUnitPick(root) {
    const { itemId, qty, selected } = unitPickValues(root);
    const auto = Math.max(0, qty - selected.length);
    root.querySelector('.up-status').required = root.querySelector('.up-order').required = !!itemId && auto > 0;
    root.querySelector('.up-summary').textContent = !itemId ? ''
        : auto === 0 ? `${qty} unit dipilih manual.`
        : selected.length === 0 ? `${auto} unit otomatis sesuai prioritas.`
        : `${selected.length} unit manual, ${auto} unit otomatis sesuai prioritas.`;
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Simpan unit pilihan manual
function setUnitPickSelection(root, selected) {
    root.querySelector('.up-units').value = JSON.stringify(selected);
    refreshUnitPick(root);
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Ganti barang pada baris dan reset pilihan unit
function setUnitPickItem(id, itemId) {
    const root = document.getElementById(id);
    if (!root) return;
    root.dataset.itemId = itemId;
    root.querySelector('.up-btn').disabled = !itemId;
    setUnitPickSelection(root, []);
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Jumlah berubah: pilihan unit dipangkas sesuai jumlah
function onUnitQtyInput(id) {
    const root = document.getElementById(id), { qty, selected } = unitPickValues(root);
    setUnitPickSelection(root, selected.slice(0, qty));
}
// [Peminjaman › Ajukan Peminjaman & Peminjaman Event] Modal Pilih Unit (checkbox, pencarian, status, urutan)
function openUnitPicker(id) {
    const root = document.getElementById(id), { itemId, qty, selected } = unitPickValues(root);
    const db = getDB(), item = db.items.find(i => i.id === itemId);
    if (!item) { toast('Pilih barang terlebih dahulu.', 'warning'); return; }
    if (qty < 1 || qty > item.stock) { toast('Isi jumlah peminjaman sesuai stok tersedia terlebih dahulu.', 'warning'); return; }
    unitPickerState = { rootId: id, units: availableUnits(db, item), max: qty, selected: new Set(selected), q: '', status: '', order: 'asc' };
    openModal(`Pilih Unit: ${escapeHtml(item.name)}`, `
        <p class="text-muted">Centang unit yang dipinjam, maksimal <b>${qty}</b>. Terpilih: <b id="up-count"></b></p>
        <div class="filter-bar">
            <input type="text" placeholder="Cari nomor / harga / catatan..." oninput="setUnitPickerFilter('q', this.value)">
            <select onchange="setUnitPickerFilter('status', this.value)">
                <option value="">Semua status</option><option value="new">New</option><option value="second">Second</option></select>
            <select onchange="setUnitPickerFilter('order', this.value)">
                <option value="asc">Nomor terkecil</option><option value="desc">Nomor terbesar</option></select>
        </div>
        <div class="pick-list" id="up-rows"></div>
        <div class="modal-actions-stack">
            <button class="btn btn-primary" onclick="confirmUnitPicker()">Simpan Pilihan</button>
            <button class="btn btn-secondary" onclick="closeModal()">Batal</button></div>`);
    renderUnitPickerRows();
}
// [Peminjaman › Modal Pilih Unit] Isi tabel unit sesuai pencarian, status, dan urutan
function renderUnitPickerRows() {
    const s = unitPickerState, body = document.getElementById('up-rows');
    if (!s || !body) return;
    const q = s.q.trim().toLowerCase();
    const rows = s.units
        .filter(u => (!s.status || u.status === s.status)
            && (!q || [u.no, unitStatusLabel(u.status), u.price, unitPriceText(u.price), u.note].filter(v => v !== undefined).join(' ').toLowerCase().includes(q)))
        .sort((a, b) => s.order === 'desc' ? compareUnits(b, a) : compareUnits(a, b));
    const full = s.selected.size >= s.max;
    body.innerHTML = rows.length ? rows.map(u => {
        const checked = s.selected.has(u.no), locked = !checked && full;
        return `<label class="pick-card${checked ? ' picked' : ''}${locked ? ' locked' : ''}">
            <input type="checkbox" ${checked ? 'checked' : ''} ${locked ? 'disabled' : ''} onchange="toggleUnitPick('${u.no}', this.checked)">
            <span class="rc-chip">No ${u.no}</span>
            <span class="pick-info"><span class="pick-top">${unitStatusBadge(u.status)}<b>${escapeHtml(unitPriceText(u.price))}</b></span>
                <small>${escapeHtml(u.note || 'Tanpa catatan')}</small></span></label>`;
    }).join('') : '<div class="rc-empty">Unit tidak ditemukan.</div>';
    document.getElementById('up-count').textContent = `${s.selected.size} / ${s.max}`;
}
// [Peminjaman › Modal Pilih Unit] Ubah pencarian, status, atau urutan
function setUnitPickerFilter(key, value) {
    unitPickerState[key] = value;
    renderUnitPickerRows();
}
// [Peminjaman › Modal Pilih Unit] Centang/lepas unit (maksimal sesuai jumlah)
function toggleUnitPick(no, checked) {
    const s = unitPickerState;
    if (checked && s.selected.size >= s.max) return;
    if (checked) s.selected.add(no); else s.selected.delete(no);
    renderUnitPickerRows();
}
// [Peminjaman › Modal Pilih Unit] Simpan pilihan unit ke baris jumlah
function confirmUnitPicker() {
    const s = unitPickerState, root = document.getElementById(s.rootId);
    setUnitPickSelection(root, [...s.selected].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })));
    unitPickerState = null;
    closeModal();
}

// [Peminjaman › Ajukan Peminjaman › Pilih Barang] Saring barang sesuai kata kunci
function onLoanItemSearchInput() {
    const input = document.getElementById('loan-item-search');
    if (!input) return;
    const query = input.value.trim().toLowerCase();
    const filtered = query
        ? loanItemPickCache.filter(i => i.name.toLowerCase().includes(query) || i.id.toLowerCase().includes(query))
        : loanItemPickCache;
    renderLoanItemDropdown(filtered.slice(0, 50));
}

// [Peminjaman › Ajukan Peminjaman › Pilih Barang] Dropdown saran barang
function renderLoanItemDropdown(items) {
    const dropdown = document.getElementById('loan-item-dropdown');
    if (!dropdown) return;
    if (!items.length) {
        dropdown.innerHTML = `<div class="ev-item-dropdown-empty">Barang tidak ditemukan.</div>`;
    } else {
        dropdown.innerHTML = items.map(i => `
            <div class="ev-item-dropdown-item" onmousedown="event.preventDefault(); selectLoanItemFromDropdown('${i.id}')">
                <span class="ev-item-dropdown-name">${escapeHtml(i.name)}</span>
                <span class="ev-item-dropdown-meta">[${escapeHtml(i.id)}] &middot; stok: ${i.stock} ${escapeHtml(i.unit || '')}</span>
            </div>`).join('');
    }
    dropdown.classList.remove('hidden');
}

// [Peminjaman › Ajukan Peminjaman › Pilih Barang] Pilih barang dari dropdown
function selectLoanItemFromDropdown(itemId) {
    const item = loanItemPickCache.find(i => i.id === itemId);
    if (!item) return;
    document.getElementById('loan-item').value = item.id;
    setUnitPickItem('loan-unit-pick', item.id);
    document.getElementById('loan-item-search').value = `[${item.id}] ${item.name} (stok: ${item.stock} ${item.unit || ''})`;
    hideLoanItemDropdown();
}

// [Peminjaman › Ajukan Peminjaman › Pilih Barang] Sembunyikan dropdown saran
function hideLoanItemDropdown() {
    const dropdown = document.getElementById('loan-item-dropdown');
    if (dropdown) dropdown.classList.add('hidden');
}

// [Peminjaman › Ajukan Peminjaman › Pilih Barang] Sembunyikan dropdown setelah jeda (klik item sempat diproses)
function hideLoanItemDropdownDelayed() {
    setTimeout(hideLoanItemDropdown, 150);
}
// [Peminjaman › Ajukan Peminjaman] Ajukan peminjaman (status menunggu Admin, stok belum dipotong)
function submitLoanForm(e) {
    e.preventDefault();
    const db = getDB();
    const itemId = document.getElementById('loan-item').value;
    const item = db.items.find(i => i.id === itemId);
    if (!item) { toast('Silakan pilih barang terlebih dahulu dari daftar pencarian.', 'danger'); return; }
    const pick = unitPickValues(document.getElementById('loan-unit-pick'));
    if (pick.qty < 1 || pick.qty > item.stock) { toast('Jumlah melebihi stok tersedia.', 'danger'); return; }
    const assigned = assignLoanUnits(db, item, pick.qty, pick);
    if (!assigned.ok) { toast(assigned.msg, 'danger'); return; }
    db.loans.push({
        id: uid('loan'), itemId, itemName: item.name, qty: pick.qty, unitNos: assigned.nos,
        borrower: document.getElementById('loan-borrower').value.trim(),
        borrowDate: document.getElementById('loan-date').value,
        returnPlan: document.getElementById('loan-return-plan').value,
        notes: document.getElementById('loan-notes').value.trim(),
        status: 'menunggu_admin', requestedBy: currentUser().name
    });
    saveDB(db);
    toast('Peminjaman berhasil diajukan, menunggu persetujuan Admin.');
    switchLoanTab('persetujuan');
    renderSidebar();
}

// ======================================================================
// PEMINJAMAN › Tab Peminjaman Event (banyak barang dalam satu paket)
// ======================================================================
// [Peminjaman Event] Penghitung id baris barang
let eventItemRowSeq = 0;
// [Peminjaman Event] Cache barang berstok untuk pencarian
let eventLoanItemsCache = null;

// [Peminjaman Event] Barang berstok untuk pencarian baris event
function getEventLoanItems() {
    if (!eventLoanItemsCache) {
        const db = getDB();
        eventLoanItemsCache = db.items.filter(i => i.stock > 0);
    }
    return eventLoanItemsCache;
}

// [Peminjaman Event] Form peminjaman event
function renderEventLoanForm() {
    eventLoanItemsCache = null;
    return `
    <div class="table-container">
        <div class="modal-body">
            <p class="text-muted" style="margin-bottom:16px;">Gunakan form ini untuk mengajukan peminjaman banyak barang sekaligus untuk keperluan event/acara. Seluruh barang akan diajukan, disetujui, dan dikembalikan sebagai satu paket.</p>
            <form id="event-loan-form" onsubmit="submitEventLoanForm(event)">
                <div class="form-row">
                    <div class="form-group"><label>Nama Event / Acara</label><input type="text" id="event-name" placeholder="cth: Wedding Ibu Sari - Ballroom Hotel X" required></div>
                    <div class="form-group"><label>Nama User / PIC Event (penanggung jawab)</label><input type="text" id="event-borrower" value="${escapeHtml(currentUser().name)}" required></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Lokasi Event (opsional)</label><input type="text" id="event-location" placeholder="cth: Hotel X, Jakarta"></div>
                    <div class="form-group"><label>Tanggal Pinjam</label><input type="date" id="event-date" value="${todayStr()}" required></div>
                </div>
                <div class="form-group"><label>Rencana Kembali</label><input type="date" id="event-return-plan" required></div>
                <div class="form-group"><label>Catatan Umum (opsional)</label><textarea id="event-notes" placeholder="catatan tambahan untuk event ini"></textarea></div>

                <div class="form-group">
                    <label>Daftar Barang yang Dipinjam <span class="badge badge-info" id="event-items-count">0 jenis · 0 unit</span></label>
                    <div id="event-items-wrap"></div>
                    <div class="ev-add-actions">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="addEventItemRow()"><i data-lucide="plus"></i>Tambah Barang</button>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="openBulkItemPicker()"><i data-lucide="list-checks"></i>Pilih Banyak Barang</button>
                    </div>
                </div>
                <p class="text-muted" style="margin:12px 0;">Pengajuan ini akan diproses sebagai satu paket, menunggu persetujuan Admin sebelum seluruh barang boleh diambil.</p>
                <button type="submit" class="btn btn-primary">Ajukan Peminjaman Event</button>
            </form>
        </div>
    </div>`;
}

// [Peminjaman Event › Daftar Barang] Tambah baris barang (pencarian, tombol hapus, jumlah dan Pilih Unit)
function addEventItemRow() {
    const wrap = document.getElementById('event-items-wrap');
    if (!wrap) return;
    const rowId = 'evrow-' + (++eventItemRowSeq);
    const hasItems = getEventLoanItems().length > 0;
    const div = document.createElement('div');
    div.className = 'event-item-row';
    div.id = rowId;
    div.innerHTML = `
        <div class="ev-item-search-wrap">
            <input type="text" class="ev-item-search" placeholder="${hasItems ? 'Cari nama atau ID barang...' : 'Tidak ada barang tersedia'}" autocomplete="off" ${hasItems ? '' : 'disabled'}
                oninput="onEventItemSearchInput('${rowId}', true)" onfocus="onEventItemSearchInput('${rowId}')" onblur="hideEventItemDropdownDelayed('${rowId}')">
            <input type="hidden" class="ev-item-select" value="">
            <div class="ev-item-dropdown hidden" id="${rowId}-dropdown"></div>
        </div>
        <button type="button" class="btn-icon text-danger" title="Hapus barang ini" onclick="removeEventItemRow('${rowId}')"><i data-lucide="trash-2"></i></button>
        ${unitPickHtml(rowId + '-units', 'updateEventItemSummary()')}
    `;
    wrap.appendChild(div);
    if (window.lucide) lucide.createIcons();
    updateEventItemSummary();
}

// [Peminjaman Event › Daftar Barang] Hapus baris barang
function removeEventItemRow(rowId) {
    const el = document.getElementById(rowId);
    if (el) el.remove();
    updateEventItemSummary();
}

// [Peminjaman Event › Daftar Barang] Barang yang sudah dipilih di baris lain
function pickedEventItemIds(exceptRowId) {
    const ids = new Set();
    document.querySelectorAll('#event-items-wrap .event-item-row').forEach(row => {
        const id = row.querySelector('.ev-item-select').value;
        if (row.id !== exceptRowId && id) ids.add(id);
    });
    return ids;
}

// [Peminjaman Event › Daftar Barang] Ringkasan jumlah jenis dan unit
function updateEventItemSummary() {
    const label = document.getElementById('event-items-count');
    if (!label) return;
    let types = 0, units = 0;
    document.querySelectorAll('#event-items-wrap .event-item-row').forEach(row => {
        if (!row.querySelector('.ev-item-select').value) return;
        types++;
        units += Number(row.querySelector('.up-qty').value) || 0;
    });
    label.textContent = `${types} jenis · ${units} unit`;
}

// [Peminjaman Event › Daftar Barang › Pencarian] Saring saran barang per baris
function onEventItemSearchInput(rowId, clearSelection) {
    const row = document.getElementById(rowId);
    if (!row) return;
    if (clearSelection) { row.querySelector('.ev-item-select').value = ''; setUnitPickItem(rowId + '-units', ''); updateEventItemSummary(); }
    const query = row.querySelector('.ev-item-search').value.trim().toLowerCase();
    const taken = pickedEventItemIds(rowId);
    const filtered = getEventLoanItems().filter(i => !taken.has(i.id)
        && (!query || i.name.toLowerCase().includes(query) || i.id.toLowerCase().includes(query)));
    renderEventItemDropdown(rowId, filtered.slice(0, 50));
}

// [Peminjaman Event › Daftar Barang › Pencarian] Dropdown saran barang per baris
function renderEventItemDropdown(rowId, items) {
    const dropdown = document.getElementById(rowId + '-dropdown');
    if (!dropdown) return;
    if (!items.length) {
        dropdown.innerHTML = `<div class="ev-item-dropdown-empty">Barang tidak ditemukan.</div>`;
    } else {
        dropdown.innerHTML = items.map(i => `
            <div class="ev-item-dropdown-item" onmousedown="event.preventDefault(); selectEventItemFromDropdown('${rowId}', '${i.id}')">
                <span class="ev-item-dropdown-name">${escapeHtml(i.name)}</span>
                <span class="ev-item-dropdown-meta">[${escapeHtml(i.id)}] &middot; stok: ${i.stock} ${escapeHtml(i.unit || '')}</span>
            </div>`).join('');
    }
    dropdown.classList.remove('hidden');
}

// [Peminjaman Event › Daftar Barang › Pencarian] Pilih barang untuk satu baris
function selectEventItemFromDropdown(rowId, itemId) {
    const row = document.getElementById(rowId);
    if (!row) return;
    const item = getEventLoanItems().find(i => i.id === itemId);
    if (!item) return;
    row.querySelector('.ev-item-select').value = item.id;
    setUnitPickItem(rowId + '-units', item.id);
    row.querySelector('.ev-item-search').value = `[${item.id}] ${item.name} (stok: ${item.stock} ${item.unit || ''})`;
    hideEventItemDropdown(rowId);
    updateEventItemSummary();
}

// [Peminjaman Event › Daftar Barang › Pencarian] Sembunyikan dropdown satu baris
function hideEventItemDropdown(rowId) {
    const dropdown = document.getElementById(rowId + '-dropdown');
    if (dropdown) dropdown.classList.add('hidden');
}

// [Peminjaman Event › Daftar Barang › Pencarian] Sembunyikan dropdown setelah jeda
function hideEventItemDropdownDelayed(rowId) {
    setTimeout(() => hideEventItemDropdown(rowId), 150);
}

// [Peminjaman Event › Pilih Banyak Barang] State pilihan masal: kata kunci, kategori, dan ID barang yang dicentang
let bulkPick = { q: '', cat: '', picked: new Set() };

// [Peminjaman Event › Pilih Banyak Barang] Barang yang bisa dipilih: berstok, belum ada di daftar, sesuai pencarian dan kategori
function bulkPickCandidates() {
    const taken = pickedEventItemIds(''), q = bulkPick.q.trim().toLowerCase();
    return getEventLoanItems().filter(i => !taken.has(i.id)
        && (!bulkPick.cat || (i.category || '').trim() === bulkPick.cat)
        && (!q || i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)));
}

// [Peminjaman Event › Pilih Banyak Barang] Buka modal pilih banyak barang sekaligus
function openBulkItemPicker() {
    bulkPick = { q: '', cat: '', picked: new Set() };
    openModal('Pilih Banyak Barang', `
        <div class="filter-bar">
            <input type="text" placeholder="Cari nama atau ID barang..." oninput="setBulkFilter('q', this.value)">
            <select onchange="setBulkFilter('cat', this.value)">
                <option value="">Semua kategori</option>${itemCategories().map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}</select>
        </div>
        <div class="bulk-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="bulk-all-btn" onclick="toggleBulkAll()"></button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="clearBulkPick()">Kosongkan pilihan</button>
        </div>
        <div class="bulk-list" id="bulk-list"></div>
        <div class="modal-actions-stack">
            <button type="button" class="btn btn-primary" id="bulk-confirm-btn" onclick="confirmBulkPick()"></button>
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
        </div>`);
    renderBulkList();
}

// [Peminjaman Event › Pilih Banyak Barang] Gambar ulang daftar centang, tombol "pilih semua", dan jumlah terpilih
function renderBulkList() {
    const list = document.getElementById('bulk-list');
    if (!list) return;
    const items = bulkPickCandidates(), allOn = items.length > 0 && items.every(i => bulkPick.picked.has(i.id));
    list.innerHTML = items.length ? items.map(i => `<label class="bulk-item${bulkPick.picked.has(i.id) ? ' picked' : ''}">
            <input type="checkbox" ${bulkPick.picked.has(i.id) ? 'checked' : ''} onchange="toggleBulkItem('${i.id}', this.checked)">
            <span class="bulk-name">${escapeHtml(i.name)}</span>
            <span class="bulk-meta">[${escapeHtml(i.id)}] &middot; stok: ${i.stock} ${escapeHtml(i.unit || '')}</span></label>`).join('')
        : '<div class="ev-item-dropdown-empty">Barang tidak ditemukan.</div>';
    document.getElementById('bulk-all-btn').textContent = allOn ? 'Lepas semua hasil' : `Pilih semua hasil (${items.length})`;
    const confirm = document.getElementById('bulk-confirm-btn');
    confirm.textContent = `Tambahkan ${bulkPick.picked.size} barang`;
    confirm.disabled = bulkPick.picked.size === 0;
}

// [Peminjaman Event › Pilih Banyak Barang] Ubah pencarian atau kategori
function setBulkFilter(key, value) {
    bulkPick[key] = value;
    renderBulkList();
}

// [Peminjaman Event › Pilih Banyak Barang] Centang atau lepas satu barang
function toggleBulkItem(itemId, checked) {
    if (checked) bulkPick.picked.add(itemId); else bulkPick.picked.delete(itemId);
    renderBulkList();
}

// [Peminjaman Event › Pilih Banyak Barang] Pilih atau lepas semua barang hasil pencarian
function toggleBulkAll() {
    const items = bulkPickCandidates(), allOn = items.every(i => bulkPick.picked.has(i.id));
    items.forEach(i => { if (allOn) bulkPick.picked.delete(i.id); else bulkPick.picked.add(i.id); });
    renderBulkList();
}

// [Peminjaman Event › Pilih Banyak Barang] Kosongkan semua pilihan
function clearBulkPick() {
    bulkPick.picked.clear();
    renderBulkList();
}

// [Peminjaman Event › Pilih Banyak Barang] Tambahkan barang terpilih sebagai baris daftar (prioritas unit: New dulu, terkecil dulu)
function confirmBulkPick() {
    const ids = [...bulkPick.picked];
    if (!ids.length) return;
    const wrap = document.getElementById('event-items-wrap');
    ids.forEach(itemId => {
        let row = [...wrap.querySelectorAll('.event-item-row')].find(r => !r.querySelector('.ev-item-select').value);
        if (!row) { addEventItemRow(); row = wrap.lastElementChild; }
        selectEventItemFromDropdown(row.id, itemId);
        const pick = row.querySelector('.unit-pick');
        pick.querySelector('.up-status').value = UNIT_PRIORITY_STATUS[0][0];
        pick.querySelector('.up-order').value = UNIT_PRIORITY_ORDER[0][0];
        refreshUnitPick(pick);
    });
    closeModal();
    updateEventItemSummary();
    toast(`${ids.length} barang ditambahkan ke daftar. Atur jumlah tiap barang bila perlu.`);
}

// [Peminjaman Event] Ajukan peminjaman event (satu record per jenis barang, eventId sama)
function submitEventLoanForm(e) {
    e.preventDefault();
    const db = getDB();
    const eventName = document.getElementById('event-name').value.trim();
    const borrower = document.getElementById('event-borrower').value.trim();
    const location = document.getElementById('event-location').value.trim();
    const borrowDate = document.getElementById('event-date').value;
    const returnPlan = document.getElementById('event-return-plan').value;
    const notes = document.getElementById('event-notes').value.trim();

    const rows = Array.from(document.querySelectorAll('#event-items-wrap .event-item-row'));
    if (!rows.length) { toast('Tambahkan minimal 1 barang untuk peminjaman event ini.', 'danger'); return; }

    const picked = {};
    for (const row of rows) {
        const pick = unitPickValues(row.querySelector('.unit-pick'));
        const item = db.items.find(i => i.id === pick.itemId);
        if (!item) { toast('Pilih barang pada setiap baris yang ditambahkan.', 'danger'); return; }
        if (pick.qty < 1) { toast('Jumlah barang harus lebih dari 0.', 'danger'); return; }
        const entry = picked[item.id] || (picked[item.id] = { qty: 0, nos: [] });
        if (entry.qty + pick.qty > item.stock) { toast(`Jumlah "${item.name}" melebihi stok tersedia.`, 'danger'); return; }
        const assigned = assignLoanUnits(db, item, pick.qty, { ...pick, exclude: new Set(entry.nos) });
        if (!assigned.ok) { toast(assigned.msg, 'danger'); return; }
        entry.qty += pick.qty;
        entry.nos.push(...assigned.nos);
    }

    const eventId = uid('event');
    Object.keys(picked).forEach(itemId => {
        const item = db.items.find(i => i.id === itemId);
        db.loans.push({
            id: uid('loan'), itemId, itemName: item.name, qty: picked[itemId].qty,
            unitNos: picked[itemId].nos.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
            borrower, borrowDate, returnPlan, notes,
            status: 'menunggu_admin', requestedBy: currentUser().name,
            eventId, eventName, eventLocation: location
        });
    });
    saveDB(db);
    toast(`Peminjaman event "${eventName}" berhasil diajukan (${Object.keys(picked).length} jenis barang), menunggu persetujuan Admin.`);
    switchLoanTab('persetujuan');
    renderSidebar();
}

// [Peminjaman › Tabel; Pengembalian › Tabel & Riwayat] Pisahkan peminjaman per paket event dan peminjaman reguler
function groupLoansByEvent(list) {
    const groups = {};
    const singles = [];
    list.forEach(l => {
        if (l.eventId) {
            if (!groups[l.eventId]) groups[l.eventId] = [];
            groups[l.eventId].push(l);
        } else {
            singles.push(l);
        }
    });
    return { groups, singles };
}

// ======================================================================
// PEMINJAMAN › Persetujuan Admin (reguler)
// ======================================================================
// [Peminjaman › Menunggu Persetujuan] Admin menyetujui, stok dipotong
function approveLoanStage(loanId, stage) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan) return;
    if (stage === 'admin') {
        if (loan.status !== 'menunggu_admin') return;
        const item = db.items.find(i => i.id === loan.itemId);
        if (!item || item.stock < loan.qty) {
            toast('Stok tidak lagi mencukupi. Peminjaman tidak dapat disetujui.', 'danger');
            return;
        }
        item.stock -= loan.qty;
        loan.status = 'dipinjam';
        loan.adminApprovedBy = currentUser().name;
        loan.adminApprovedDate = todayStr();
        saveDB(db);
        toast('Peminjaman disetujui Admin. Stok diperbarui, barang siap diambil.');
    }
    renderPage('loans');
    renderSidebar();
}

// [Peminjaman › Menunggu Persetujuan] Admin menolak pengajuan
function rejectLoan(loanId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan) return;
    const reason = prompt('Alasan penolakan (opsional):', '') || '';
    loan.status = 'ditolak';
    loan.rejectedBy = currentUser().name;
    loan.rejectedDate = todayStr();
    loan.rejectReason = reason.trim();
    saveDB(db);
    toast('Pengajuan peminjaman ditolak.', 'warning');
    renderPage('loans');
    renderSidebar();
}

// ======================================================================
// PENGEMBALIAN › Kendala barang (hilang, habis, rusak, maintenance)
// ======================================================================
// [Pengembalian (reguler & event) › Form] Jenis kendala dan aturan fotonya
const KENDALA_TYPES = [
    { value: 'hilang',      label: 'Hilang',      badge: 'badge-danger',  photoRequired: false },
    { value: 'habis',       label: 'Habis',       badge: 'badge-info',    photoRequired: true  },
    { value: 'rusak',       label: 'Rusak',       badge: 'badge-danger',  photoRequired: false },
    { value: 'maintenance', label: 'Maintenance', badge: 'badge-warning', photoRequired: false }
];
// [Pengembalian › Form & Tabel] Data jenis kendala
function kendalaMeta(type) { return KENDALA_TYPES.find(t => t.value === type) || null; }
// [Pengembalian › Form & Tabel] Label jenis kendala
function kendalaLabel(type) { const m = kendalaMeta(type); return m ? m.label : (type || '-'); }
// [Pengembalian › Form & Tabel] Warna badge jenis kendala
function kendalaBadgeClass(type) { const m = kendalaMeta(type); return m ? m.badge : 'badge-muted'; }
// [Pengembalian › Form] Apakah jenis kendala wajib foto
function kendalaNeedsPhoto(type) { const m = kendalaMeta(type); return !!(m && m.photoRequired); }

// [Pengembalian (reguler & event) › Form] Draft kendala yang sedang disusun per barang
let returnIssueDraft = {};

let returnIssueAllowHabis = {};
// [Pengembalian (reguler & event) › Form › Pilih Unit] Unit yang dipinjam per barang: { itemId, nos } (kosong untuk data lama tanpa nomor unit)
let returnIssueUnits = {};
// [Pengembalian (reguler & event) › Form] Siapkan draft kendala satu barang
function initKendalaDraft(key, allowHabis, loan) {
    returnIssueDraft[key] = [];
    returnIssueAllowHabis[key] = !!allowHabis;
    returnIssueUnits[key] = loan && loan.unitNos && loan.unitNos.length ? { itemId: loan.itemId, nos: loan.unitNos.slice() } : null;
}

// [Pengembalian › Form] Jenis kendala yang boleh dipilih (Habis hanya untuk ATK)
function kendalaTypesFor(key) {
    return returnIssueAllowHabis[key] ? KENDALA_TYPES : KENDALA_TYPES.filter(t => t.value !== 'habis');
}
// [Pengembalian › Form] Ambil draft kendala satu barang
function getKendalaDraft(key) {
    if (!returnIssueDraft[key]) returnIssueDraft[key] = [];
    return returnIssueDraft[key];
}
// [Pengembalian › Form & Tabel] Total unit bermasalah
function kendalaTotalQty(list) { return (list || []).reduce((sum, k) => sum + (Number(k.qty) || 0), 0); }

// [Pengembalian (reguler & event) › Form] Kotak isian kendala satu barang
function kendalaFieldHtml(key, maxQty) {
    return `
    <div class="kendala-box">
        <div class="kendala-head">
            <div>
                <div class="kendala-title">Kendala Barang</div>
                <div class="kendala-hint">Tekan "Kendala" bila ada unit yang bermasalah. Satu barang boleh punya lebih dari satu kendala sekaligus.${returnIssueAllowHabis[key] ? '' : '<br>Jenis kendala <strong>Habis</strong> hanya tersedia untuk Barang Habis Pakai/ATK.'}</div>
            </div>
            <button type="button" class="btn btn-sm btn-warning" onclick="addKendalaRow('${key}', ${maxQty})">
                <i data-lucide="alert-triangle"></i>Kendala
            </button>
        </div>
        <div id="kendala-rows-${key}"></div>
        <div class="kendala-summary" id="kendala-summary-${key}"></div>
    </div>`;
}

// [Pengembalian › Form] Tambah baris kendala
function addKendalaRow(key, maxQty) {
    const list = getKendalaDraft(key);
    const sisa = maxQty - kendalaTotalQty(list);
    if (sisa <= 0) {
        toast(`Seluruh ${maxQty} unit sudah tercakup kendala. Ubah jumlah pada kendala yang ada bila perlu.`, 'warning');
        return;
    }
    const tersedia = kendalaTypesFor(key);
    if (list.length >= tersedia.length) {
        toast('Semua jenis kendala sudah ditambahkan untuk barang ini.', 'warning');
        return;
    }
    const used = list.map(k => k.type);
    const next = tersedia.find(t => !used.includes(t.value)) || tersedia[0];
    list.push({ id: uid('kdl'), type: next.value, qty: Math.min(1, sisa), note: '', photo: '', unitNos: [] });
    renderKendalaRows(key, maxQty);
}

// [Pengembalian › Form] Hapus baris kendala
function removeKendalaRow(key, id, maxQty) {
    returnIssueDraft[key] = getKendalaDraft(key).filter(k => k.id !== id);
    renderKendalaRows(key, maxQty);
}

// [Pengembalian › Form] Ubah isi baris kendala
function updateKendalaRow(key, id, field, value, maxQty, rerender) {
    const k = getKendalaDraft(key).find(x => x.id === id);
    if (!k) return;
    if (field === 'qty') {
        let n = Math.floor(Number(value) || 0);
        if (n < 0) n = 0;
        k.qty = n;
        if (Array.isArray(k.unitNos) && k.unitNos.length > n) k.unitNos = k.unitNos.slice(0, n);
    } else {
        k[field] = value;
    }
    if (rerender) renderKendalaRows(key, maxQty);
    else { updateKendalaSummary(key, maxQty); renderKendalaUnitPickers(key); }
}

// [Pengembalian › Form › Pilih Unit] Unit yang masih bisa dipilih di satu kendala: unit yang dipinjam dan belum dipakai kendala lain
function kendalaUnitPool(key, k) {
    const reg = returnIssueUnits[key];
    if (!reg) return [];
    const takenElsewhere = new Set(getKendalaDraft(key).filter(x => x.id !== k.id).flatMap(x => x.unitNos || []));
    return reg.nos.filter(no => !takenElsewhere.has(no)).map(no => findUnit(reg.itemId, no));
}
// [Pengembalian › Form › Pilih Unit] Gambar ulang kartu pilih unit di semua kendala satu barang
function renderKendalaUnitPickers(key) {
    getKendalaDraft(key).forEach(k => {
        const box = document.getElementById(`kendala-units-${key}-${k.id}`);
        if (!box) return;
        const qty = Math.floor(Number(k.qty) || 0), picked = k.unitNos || [];
        box.innerHTML = qty > 0
            ? unitPickCardsHtml(kendalaUnitPool(key, k), picked, qty, no => `toggleKendalaUnit('${key}','${k.id}','${no}',this.checked)`)
            : '<div class="kendala-hint">Isi jumlah unit bermasalah dulu.</div>';
        const counter = document.getElementById(`kendala-ucount-${key}-${k.id}`);
        if (counter) counter.textContent = `${picked.length} / ${qty} dipilih`;
    });
}
// [Pengembalian › Form › Pilih Unit] Centang atau lepas unit bermasalah (maksimal sesuai jumlah unit bermasalah)
function toggleKendalaUnit(key, id, no, checked) {
    const k = getKendalaDraft(key).find(x => x.id === id);
    if (!k) return;
    k.unitNos = k.unitNos || [];
    if (checked && k.unitNos.length >= (Math.floor(Number(k.qty) || 0))) { renderKendalaUnitPickers(key); return; }
    k.unitNos = checked ? [...k.unitNos, no] : k.unitNos.filter(x => x !== no);
    k.unitNos.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    renderKendalaUnitPickers(key);
}

// [Pengembalian › Form] Render baris kendala
function renderKendalaRows(key, maxQty) {
    const wrap = document.getElementById(`kendala-rows-${key}`);
    if (!wrap) return;
    const list = getKendalaDraft(key);
    wrap.innerHTML = list.map((k, idx) => {
        const wajibFoto = kendalaNeedsPhoto(k.type);
        return `
        <div class="kendala-row">
            <div class="kendala-row-head">
                <span class="badge ${kendalaBadgeClass(k.type)}">Kendala ${idx + 1}: ${kendalaLabel(k.type)}</span>
                <button type="button" class="btn-icon text-danger" title="Hapus kendala ini" onclick="removeKendalaRow('${key}','${k.id}',${maxQty})">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Jenis Kendala</label>
                    <select onchange="updateKendalaRow('${key}','${k.id}','type',this.value,${maxQty},true)">
                        ${kendalaTypesFor(key).map(t => `<option value="${t.value}" ${t.value === k.type ? 'selected' : ''}>${t.label}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Jumlah Unit Bermasalah</label>
                    <input type="number" min="1" max="${maxQty}" value="${k.qty}"
                           oninput="updateKendalaRow('${key}','${k.id}','qty',this.value,${maxQty},false)">
                </div>
            </div>
            ${returnIssueUnits[key] ? `<div class="form-group">
                <label>Pilih Unit Bermasalah <span class="kendala-unit-count" id="kendala-ucount-${key}-${k.id}"></span></label>
                <div id="kendala-units-${key}-${k.id}"></div>
            </div>` : ''}
            <div class="form-group">
                <label>${k.type === 'habis' ? 'Catatan' : 'Kronologi'} (opsional)</label>
                <textarea rows="2" placeholder="${k.type === 'habis' ? 'cth: habis terpakai saat acara' : 'cth: jatuh saat pemasangan, layar pecah'}"
                          oninput="updateKendalaRow('${key}','${k.id}','note',this.value,${maxQty},false)">${escapeHtml(k.note || '')}</textarea>
            </div>
            <div class="form-group">
                <label>Foto Bukti ${wajibFoto ? '<span class="text-danger">(wajib untuk kendala Habis)</span>' : '(opsional)'}</label>
                <div style="display:flex;gap:8px;">
                    <div class="upload-box" style="flex:1;" onclick="document.getElementById('kendala-file-${key}-${k.id}').click()">
                        <i data-lucide="upload"></i><div>Unggah dari galeri</div>
                    </div>
                    <div class="upload-box" style="flex:1;" onclick="captureKendalaPhoto('${key}','${k.id}',${maxQty})">
                        <i data-lucide="camera"></i><div>Ambil foto langsung</div>
                    </div>
                </div>
                <input type="file" class="hidden" accept="image/*" id="kendala-file-${key}-${k.id}"
                       onchange="uploadKendalaPhoto(event,'${key}','${k.id}',${maxQty})">
                ${k.photo ? `<img src="${k.photo}" class="upload-preview">` : ''}
            </div>
        </div>`;
    }).join('');
    updateKendalaSummary(key, maxQty);
    renderKendalaUnitPickers(key);
    if (window.lucide) lucide.createIcons();
}

// [Pengembalian › Form] Ringkasan sisa unit kondisi baik
function updateKendalaSummary(key, maxQty) {
    const el = document.getElementById(`kendala-summary-${key}`);
    if (!el) return;
    const list = getKendalaDraft(key);
    if (!list.length) {
        el.innerHTML = `<span class="badge badge-success">Tanpa kendala</span>
            <span class="kendala-hint">Seluruh ${maxQty} unit dianggap kembali dalam kondisi baik.</span>`;
        return;
    }
    const total = kendalaTotalQty(list);
    const sisa = maxQty - total;
    const lebih = total > maxQty;
    el.innerHTML = `
        <div class="kendala-summary-list">
            ${list.map(k => `<span class="badge ${kendalaBadgeClass(k.type)}">${kendalaLabel(k.type)}: ${Number(k.qty) || 0} unit</span>`).join('')}
        </div>
        <div class="${lebih ? 'text-danger' : 'kendala-hint'}" style="margin-top:6px;">
            Total bermasalah: <strong>${total}</strong> dari ${maxQty} unit &middot;
            ${lebih
                ? `Melebihi jumlah barang yang dikembalikan (maks ${maxQty}).`
                : `Sisa <strong>${sisa}</strong> unit tanpa kendala &rarr; kembali ke stok.`}
        </div>`;
}

// [Pengembalian › Form] Foto bukti dari kamera
function captureKendalaPhoto(key, id, maxQty) {
    openCameraCapture((dataUrl) => {
        const k = getKendalaDraft(key).find(x => x.id === id);
        if (!k) return;
        k.photo = dataUrl;
        renderKendalaRows(key, maxQty);
    }, 'Ambil Foto Bukti Kendala');
}

// [Pengembalian › Form] Foto bukti dari galeri
function uploadKendalaPhoto(e, key, id, maxQty) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
        const k = getKendalaDraft(key).find(x => x.id === id);
        if (!k) return;
        k.photo = ev.target.result;
        renderKendalaRows(key, maxQty);
    };
    reader.readAsDataURL(file);
}

// [Pengembalian (reguler & event) › Form] Validasi kendala sebelum diajukan
function validateKendalaDraft(key, maxQty, itemName) {
    const raw = getKendalaDraft(key);
    const label = itemName ? `"${itemName}"` : 'barang ini';
    const issues = raw.map(k => ({
        id: k.id, type: k.type, qty: Math.floor(Number(k.qty) || 0),
        note: (k.note || '').trim(), photo: k.photo || '', unitNos: (k.unitNos || []).slice()
    }));
    for (const k of issues) {
        if (!kendalaMeta(k.type)) return { ok: false, msg: `Jenis kendala tidak dikenal pada ${label}.` };
        if (k.type === 'habis' && !returnIssueAllowHabis[key]) {
            return { ok: false, msg: `Kendala "Habis" hanya berlaku untuk Barang Habis Pakai/ATK, sedangkan ${label} bukan barang habis pakai.` };
        }
        if (k.qty <= 0) return { ok: false, msg: `Jumlah unit untuk kendala ${kendalaLabel(k.type)} pada ${label} minimal 1.` };
        if (kendalaNeedsPhoto(k.type) && !k.photo) return { ok: false, msg: `Foto bukti wajib untuk kendala ${kendalaLabel(k.type)} pada ${label}.` };
        if (returnIssueUnits[key] && k.unitNos.length !== k.qty) return { ok: false, msg: `Pilih ${k.qty} unit bermasalah untuk kendala ${kendalaLabel(k.type)} pada ${label} (baru ${k.unitNos.length} dipilih).` };
    }
    const types = issues.map(k => k.type);
    const dobel = types.find((t, i) => types.indexOf(t) !== i);
    if (dobel) return { ok: false, msg: `Kendala ${kendalaLabel(dobel)} pada ${label} ditambahkan lebih dari sekali. Gabungkan jumlahnya dalam satu baris.` };
    const total = kendalaTotalQty(issues);
    if (total > maxQty) return { ok: false, msg: `Total unit bermasalah (${total}) pada ${label} melebihi jumlah yang dikembalikan (${maxQty}).` };
    return { ok: true, issues, total, qtyGood: maxQty - total };
}

// ======================================================================
// PENGEMBALIAN › Alur persetujuan (Admin, lalu Manajemen untuk Rusak/Maintenance)
// ======================================================================
// [Pengembalian] Jenis kendala yang cukup disetujui Admin (Habis dan Hilang)
const ISSUES_ADMIN_ONLY = ['habis', 'hilang'];
// [Pengembalian (reguler & event) › Persetujuan] Cek perlu persetujuan Manajemen (hanya Rusak/Maintenance)
function returnNeedsManagement(loan) {
    if (Array.isArray(loan.pendingIssues)) return loan.pendingIssues.some(k => !ISSUES_ADMIN_ONLY.includes(k.type) && (Number(k.qty) || 0) > 0);
    return !['baik', 'habis_pakai', 'hilang'].includes(loan.pendingCondition);
}

// [Pengembalian › Persetujuan Admin] Finalisasi di tahap Admin: stok kembali, kendala dicatat
function finalizeAdminReturn(db, loan) {
    const issues = Array.isArray(loan.pendingIssues) ? loan.pendingIssues : [];
    if (issues.length || ['habis_pakai', 'hilang'].includes(loan.pendingCondition)) {
        finalizeProblemReturn(db, loan, loan.pendingCondition);
    } else {
        const item = db.items.find(i => i.id === loan.itemId);
        if (item) item.stock += loan.qty;
    }
    loan.status = 'dikembalikan';
    loan.returnDate = todayStr();
    loan.condition = issues.length ? conditionFromIssues(issues) : (loan.pendingCondition || 'baik');
    loan.issues = issues.map(k => Object.assign({}, k));
    loan.returnNotes = loan.pendingReturnNotes || '';
    loan.processedBy = loan.returnSubmittedBy;
    loan.returnApprovedBy = currentUser().name;
    loan.adminReturnApprovedBy = currentUser().name;
    loan.managementApproval = 'tidak_diperlukan';
    clearPendingReturnFields(loan);
}
// [Pengembalian › Persetujuan] Kondisi ringkas dari daftar kendala
function conditionFromIssues(issues) {
    if (!issues || !issues.length) return 'baik';
    if (issues.length === 1) {
        const map = { hilang: 'hilang', habis: 'habis_pakai', rusak: 'rusak', maintenance: 'mt' };
        return map[issues[0].type] || 'campuran';
    }
    return 'campuran';
}

// [Pengembalian › Persetujuan] Kalimat kronologi gabungan semua kendala
function kendalaChronologyText(issues) {
    return (issues || [])
        .map(k => `${kendalaLabel(k.type)} (${k.qty} unit)${k.note ? ': ' + k.note : ''}`)
        .join(' | ');
}

// [Pengembalian › Tabel & Riwayat] Badge ringkas kendala dan jumlah baik
function kendalaSummaryHtml(issues, totalQty) {
    if (!issues || !issues.length) return '<span class="badge badge-success">Tanpa kendala</span>';
    const total = kendalaTotalQty(issues);
    const sisa = (Number(totalQty) || 0) - total;
    const badges = issues.map(k => `<span class="badge ${kendalaBadgeClass(k.type)}">${kendalaLabel(k.type)}: ${k.qty}</span>`).join(' ');
    return badges + (sisa > 0 ? ` <span class="badge badge-success">Baik: ${sisa}</span>` : '');
}

// [Pengembalian › Tabel Menunggu Persetujuan] Sel kondisi pengajuan pengembalian
function pendingConditionCell(loan) {
    const base = Array.isArray(loan.pendingIssues) ? kendalaSummaryHtml(loan.pendingIssues, loan.qty) : conditionBadge(loan.pendingCondition);
    const need = returnNeedsManagement(loan);
    return `<div class="status-stack">${base}${need ? '<span class="badge badge-warning">Perlu Approval Manajemen</span>' : ''}</div>`;
}

// [Pengembalian › Riwayat] Sel kondisi pengembalian final
function historyConditionCell(loan) {
    if (Array.isArray(loan.issues)) return kendalaSummaryHtml(loan.issues, loan.qty);
    return conditionBadge(loan.condition);
}
// [Pengembalian › Reguler] Form pengembalian satu barang
function openReturnForm(loanId) {
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan) return;
    const item = db.items.find(i => i.id === loan.itemId);
    const key = 'single';
    initKendalaDraft(key, !!(item && item.isConsumable), loan);
    openModal('Ajukan Pengembalian Barang', `
        <form id="return-form" onsubmit="submitReturnForm(event, '${loanId}')">
            <div class="kendala-item-head">
                ${escapeHtml(loan.itemName)}
                <span class="text-muted">&middot; dikembalikan: ${loan.qty} unit</span>
            </div>
            ${kendalaFieldHtml(key, loan.qty)}
            <div class="form-group"><label>Catatan Pengembalian (opsional)</label><textarea id="return-notes"></textarea></div>
            <p class="text-muted" style="margin-bottom:12px;">Pengembalian tanpa kendala, atau hanya kendala Hilang/Habis, cukup persetujuan Admin. Kendala Rusak/Maintenance perlu persetujuan Admin lalu Manajemen.</p>
            <button type="submit" class="btn btn-primary">Ajukan Pengembalian</button>
        </form>
    `);
    renderKendalaRows(key, loan.qty);
}

// [Pengembalian › Reguler] Ajukan pengembalian beserta kendalanya
function submitReturnForm(e, loanId) {
    e.preventDefault();
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan) return;
    const res = validateKendalaDraft('single', loan.qty, loan.itemName);
    if (!res.ok) { toast(res.msg, 'danger'); return; }
    loan.status = 'menunggu_admin_pengembalian';
    loan.pendingIssues = res.issues;
    loan.pendingCondition = conditionFromIssues(res.issues);
    loan.pendingChronology = kendalaChronologyText(res.issues);
    loan.pendingReturnNotes = document.getElementById('return-notes').value.trim();
    loan.returnSubmittedBy = currentUser().name;
    loan.returnSubmittedDate = todayStr();
    delete loan.pendingQtyRecovered; delete loan.pendingPhoto;
    if (!saveDB(db)) return;
    closeModal();
    toast(res.issues.length
        ? `Pengembalian diajukan dengan ${res.issues.length} kendala (${res.total} dari ${loan.qty} unit bermasalah), menunggu Admin.`
        : 'Pengembalian diajukan, menunggu persetujuan Admin.', 'warning');
    returnTab = 'persetujuan';
    navigateTo('returns');
}

// [Pengembalian (reguler & event)] Hapus field pengajuan setelah final atau ditolak
function clearPendingReturnFields(loan) {
    delete loan.pendingCondition; delete loan.pendingChronology; delete loan.pendingLastLocation;
    delete loan.pendingQtyRecovered; delete loan.pendingPhoto; delete loan.pendingReturnNotes;
    delete loan.pendingIssues;
}

// [Pengembalian (reguler & event) › Persetujuan] Catat kendala ke modul terkait (mendukung data lama)
function finalizeProblemReturn(db, loan, condition) {

    if (Array.isArray(loan.pendingIssues)) { finalizeIssuesReturn(db, loan); return; }

    if (condition === 'hilang') {
        const qtyFound = Math.min(loan.pendingQtyRecovered || 0, loan.qty);
        const qtyLost = loan.qty - qtyFound;
        if (qtyFound > 0) { const item = db.items.find(i => i.id === loan.itemId); if (item) item.stock += qtyFound; }
        if (qtyLost > 0) {
            db.lost.push({
                id: uid('lost'), itemId: loan.itemId, itemName: loan.itemName, qty: qtyLost,
                lastLocation: loan.pendingLastLocation || '', description: loan.pendingChronology || '',
                source: 'pengembalian', loanId: loan.id,
                reportedBy: loan.returnSubmittedBy, date: todayStr(), status: 'writeoff'
            });
        }
    } else if (condition === 'rusak') {
        const qtyFixed = Math.min(loan.pendingQtyRecovered || 0, loan.qty);
        const qtyPermanent = loan.qty - qtyFixed;
        if (qtyFixed > 0) { const item = db.items.find(i => i.id === loan.itemId); if (item) item.stock += qtyFixed; }
        if (qtyPermanent > 0) {
            db.damages.push({
                id: uid('dmg'), itemId: loan.itemId, itemName: loan.itemName, qty: qtyPermanent,
                type: 'rusak', description: loan.pendingChronology || '',
                source: 'pengembalian', loanId: loan.id,
                reportedBy: loan.returnSubmittedBy, date: todayStr(), status: 'rusak'
            });
        }
    } else if (condition === 'mt') {
        const qtyMt = Math.min(loan.pendingQtyRecovered ?? loan.qty, loan.qty);
        const qtyGood = loan.qty - qtyMt;
        if (qtyGood > 0) { const item = db.items.find(i => i.id === loan.itemId); if (item) item.stock += qtyGood; }
        if (qtyMt > 0) {
            db.damages.push({
                id: uid('dmg'), itemId: loan.itemId, itemName: loan.itemName, qty: qtyMt,
                type: 'mt', description: loan.pendingChronology || '',
                source: 'pengembalian', loanId: loan.id,
                reportedBy: loan.returnSubmittedBy, date: todayStr(), status: 'menunggu'
            });
        }
    } else if (condition === 'habis_pakai') {
        db.consumables.push({
            id: uid('cons'), itemId: loan.itemId, itemName: loan.itemName, qty: loan.qty,
            level: 'habis_pakai', photo: loan.pendingPhoto || '', note: loan.pendingChronology || '',
            source: 'pengembalian', loanId: loan.id,
            reportedBy: loan.returnSubmittedBy, date: todayStr(), status: 'disetujui'
        });
    }
}

// [Pengembalian (reguler & event) › Persetujuan] Kendala menjadi record Barang Hilang, Rusak/MT, atau ATK; sisa kembali ke stok
function finalizeIssuesReturn(db, loan) {
    const issues = loan.pendingIssues || [];
    const totalProblem = kendalaTotalQty(issues);
    const qtyGood = Math.max(0, loan.qty - totalProblem);
    if (qtyGood > 0) {
        const item = db.items.find(i => i.id === loan.itemId);
        if (item) item.stock += qtyGood;
    }
    const item = db.items.find(i => i.id === loan.itemId) || {};
    issues.forEach(k => {
        const qty = Number(k.qty) || 0;
        if (qty <= 0) return;
        const base = {
            itemId: loan.itemId, itemName: loan.itemName,
            source: 'pengembalian', loanId: loan.id,
            reportedBy: loan.returnSubmittedBy, date: todayStr()
        };
        const desc = k.note || '';
        // Satu catatan per unit bila nomor unit dipilih; data lama tanpa nomor unit tetap satu catatan dengan jumlah
        const perUnit = build => (k.unitNos && k.unitNos.length
            ? k.unitNos.map(no => build({ qty: 1, unitNo: no, unitSnap: unitSnapshot(item, no) }))
            : [build({ qty })]);
        if (k.type === 'hilang') {
            db.lost.push(...perUnit(unit => Object.assign({}, base, unit, {
                id: uid('lost'), lastLocation: loan.pendingLastLocation || '',
                description: desc, photo: k.photo || '', status: 'writeoff'
            })));
        } else if (k.type === 'rusak') {
            db.damages.push(...perUnit(unit => Object.assign({}, base, unit, {
                id: uid('dmg'), type: 'rusak', description: desc,
                photo: k.photo || '', status: 'rusak'
            })));
        } else if (k.type === 'maintenance') {
            db.damages.push(...perUnit(unit => Object.assign({}, base, unit, {
                id: uid('dmg'), type: 'mt', description: desc,
                photo: k.photo || '', status: 'menunggu'
            })));
        } else if (k.type === 'habis') {
            db.consumables.push(...perUnit(unit => Object.assign({}, base, unit, {
                id: uid('cons'), level: 'habis_pakai', photo: k.photo || '',
                note: desc, status: 'disetujui'
            })));
        }
    });
}

// [Pengembalian › Reguler › Persetujuan Admin] Admin memeriksa: tanpa kendala final, rusak/MT lanjut Manajemen
function approveReturnAdmin(loanId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan || loan.status !== 'menunggu_admin_pengembalian') return;

    const tanpaKendala = !returnNeedsManagement(loan);
    if (tanpaKendala) {
        finalizeAdminReturn(db, loan);
        saveDB(db);
        toast('Pengembalian selesai diproses Admin & stok diperbarui.');
    } else {
        loan.status = 'menunggu_manajemen_pengembalian';
        loan.adminReturnApprovedBy = currentUser().name;
        loan.adminReturnApprovedDate = todayStr();
        saveDB(db);
        toast('Disetujui Admin, diteruskan ke Manajemen untuk persetujuan akhir.', 'warning');
    }
    renderPage('returns');
    renderSidebar();
}

// [Pengembalian › Reguler › Persetujuan Admin] Admin menolak, kembali ke Sedang Dipinjam
function rejectReturnAdmin(loanId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan || loan.status !== 'menunggu_admin_pengembalian') return;
    if (!confirm('Tolak pengajuan pengembalian ini? Barang akan kembali berstatus Sedang Dipinjam.')) return;
    loan.status = 'dipinjam';
    clearPendingReturnFields(loan);
    delete loan.returnSubmittedBy; delete loan.returnSubmittedDate;
    saveDB(db);
    toast('Pengajuan pengembalian ditolak Admin, kembali ke status Sedang Dipinjam.', 'warning');
    renderPage('returns');
    renderSidebar();
}

// [Pengembalian › Reguler › Persetujuan Manajemen] Manajemen menyetujui (final)
function approveReturnManajemen(loanId) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan || loan.status !== 'menunggu_manajemen_pengembalian') return;
    const condition = loan.pendingCondition;
    loan.status = 'dikembalikan';
    loan.returnDate = todayStr();
    loan.condition = condition;

    if (Array.isArray(loan.pendingIssues)) loan.issues = loan.pendingIssues.map(k => Object.assign({}, k));
    loan.returnNotes = loan.pendingReturnNotes || '';
    loan.processedBy = loan.returnSubmittedBy;
    loan.returnApprovedBy = currentUser().name;
    finalizeProblemReturn(db, loan, condition);
    clearPendingReturnFields(loan);
    saveDB(db);
    const jml = Array.isArray(loan.issues) ? loan.issues.length : 0;
    toast(jml > 1
        ? `Pengembalian disetujui. ${jml} kendala dicatat terpisah ke modul terkait.`
        : 'Pengembalian disetujui & kendala dicatat ke modul terkait.', 'warning');
    renderPage('returns');
    renderSidebar();
}

// [Pengembalian › Reguler › Persetujuan Manajemen] Manajemen menolak, kembali ke Sedang Dipinjam
function rejectReturnManajemen(loanId) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB();
    const loan = db.loans.find(l => l.id === loanId);
    if (!loan || loan.status !== 'menunggu_manajemen_pengembalian') return;
    if (!confirm('Tolak pengajuan pengembalian ini? Barang akan kembali berstatus Sedang Dipinjam.')) return;
    loan.status = 'dipinjam';
    clearPendingReturnFields(loan);
    delete loan.returnSubmittedBy; delete loan.returnSubmittedDate; delete loan.adminReturnApprovedBy; delete loan.adminReturnApprovedDate;
    saveDB(db);
    toast('Pengajuan pengembalian ditolak Manajemen, kembali ke status Sedang Dipinjam.', 'warning');
    renderPage('returns');
    renderSidebar();
}

// ======================================================================
// PEMINJAMAN & PENGEMBALIAN › Aksi paket Event
// ======================================================================
// [Peminjaman Event › Persetujuan] Admin menyetujui semua barang event (stok dicek dulu)
function approveEventLoan(eventId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_admin');
    if (!items.length) return;
    for (const loan of items) {
        const item = db.items.find(i => i.id === loan.itemId);
        if (!item || item.stock < loan.qty) {
            toast(`Stok "${loan.itemName}" tidak lagi mencukupi. Peminjaman event tidak dapat disetujui.`, 'danger');
            return;
        }
    }
    items.forEach(loan => {
        const item = db.items.find(i => i.id === loan.itemId);
        item.stock -= loan.qty;
        loan.status = 'dipinjam';
        loan.adminApprovedBy = currentUser().name;
        loan.adminApprovedDate = todayStr();
    });
    saveDB(db);
    toast(`Peminjaman event "${items[0].eventName}" disetujui Admin (${items.length} jenis barang). Stok diperbarui.`);
    renderPage('loans');
    renderSidebar();
}

// [Peminjaman Event › Persetujuan] Admin menolak seluruh barang event
function rejectEventLoan(eventId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_admin');
    if (!items.length) return;
    const reason = prompt('Alasan penolakan (opsional):', '') || '';
    items.forEach(loan => {
        loan.status = 'ditolak';
        loan.rejectedBy = currentUser().name;
        loan.rejectedDate = todayStr();
        loan.rejectReason = reason.trim();
    });
    saveDB(db);
    toast('Pengajuan peminjaman event ditolak (seluruh barang).', 'warning');
    renderPage('loans');
    renderSidebar();
}

// [Peminjaman Event › Pengembalian] Form pengembalian event (kendala per barang)
function openEventReturnForm(eventId) {
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'dipinjam');
    if (!items.length) return;
    const first = items[0];

    items.forEach(l => {
        const it = db.items.find(i => i.id === l.itemId);
        initKendalaDraft(l.id, !!(it && it.isConsumable), l);
    });
    const rowsHtml = items.map(l => `
        <div class="kendala-item-block">
            <div class="kendala-item-head">
                ${escapeHtml(l.itemName)}
                <span class="text-muted">&middot; dikembalikan: ${l.qty} unit</span>
            </div>
            ${kendalaFieldHtml(l.id, l.qty)}
        </div>`).join('');
    openModal(`Proses Pengembalian Event: ${first.eventName}`, `
        <form id="event-return-form" onsubmit="submitEventReturnForm(event, '${eventId}')">
            <p class="text-muted" style="margin-bottom:8px;">Tambahkan kendala untuk masing-masing barang bila ada. Barang tanpa kendala dianggap kembali dalam kondisi baik.</p>
            ${rowsHtml}
            <div class="form-group" style="margin-top:12px;"><label>Catatan Pengembalian Umum (opsional)</label><textarea id="evret-notes"></textarea></div>
            <p class="text-muted" style="margin-bottom:12px;">Barang tanpa kendala, atau hanya kendala Hilang/Habis, cukup persetujuan Admin. Kendala Rusak/Maintenance perlu persetujuan Admin lalu Manajemen.</p>
            <button type="submit" class="btn btn-primary">Ajukan Pengembalian Event</button>
        </form>
    `);
    items.forEach(l => renderKendalaRows(l.id, l.qty));
}

// [Peminjaman Event › Pengembalian] Ajukan pengembalian satu paket event
function submitEventReturnForm(e, eventId) {
    e.preventDefault();
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'dipinjam');
    if (!items.length) return;
    const notes = document.getElementById('evret-notes').value.trim();

    const hasil = {};
    for (const loan of items) {
        const res = validateKendalaDraft(loan.id, loan.qty, loan.itemName);
        if (!res.ok) { toast(res.msg, 'danger'); return; }
        hasil[loan.id] = res;
    }
    let totalKendala = 0;
    items.forEach(loan => {
        const res = hasil[loan.id];
        totalKendala += res.issues.length;
        loan.status = 'menunggu_admin_pengembalian';
        loan.pendingIssues = res.issues;
        loan.pendingCondition = conditionFromIssues(res.issues);
        loan.pendingChronology = kendalaChronologyText(res.issues);
        loan.pendingReturnNotes = notes;
        loan.returnSubmittedBy = currentUser().name;
        loan.returnSubmittedDate = todayStr();
        delete loan.pendingQtyRecovered; delete loan.pendingPhoto;
    });
    if (!saveDB(db)) return;
    closeModal();
    toast(totalKendala
        ? `Pengembalian event diajukan dengan ${totalKendala} kendala, menunggu persetujuan Admin.`
        : 'Pengembalian event diajukan, menunggu persetujuan Admin.', 'warning');
    returnTab = 'persetujuan';
    navigateTo('returns');
}

// [Peminjaman Event › Pengembalian › Persetujuan Admin] Admin memeriksa pengembalian event
function approveEventReturnAdmin(eventId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_admin_pengembalian');
    if (!items.length) return;
    items.forEach(loan => {
        const tanpaKendala = !returnNeedsManagement(loan);
        if (tanpaKendala) {
            finalizeAdminReturn(db, loan);
        } else {
            loan.status = 'menunggu_manajemen_pengembalian';
            loan.adminReturnApprovedBy = currentUser().name;
            loan.adminReturnApprovedDate = todayStr();
        }
    });
    saveDB(db);
    toast(`Pengembalian event "${items[0].eventName}" diperiksa Admin. Barang rusak/MT diteruskan ke Manajemen.`, 'warning');
    renderPage('returns');
    renderSidebar();
}

// [Peminjaman Event › Pengembalian › Persetujuan Admin] Admin menolak pengembalian event
function rejectEventReturnAdmin(eventId) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_admin_pengembalian');
    if (!items.length) return;
    if (!confirm('Tolak pengajuan pengembalian event ini? Semua barang akan kembali berstatus Sedang Dipinjam.')) return;
    items.forEach(loan => {
        loan.status = 'dipinjam';
        clearPendingReturnFields(loan);
        delete loan.returnSubmittedBy; delete loan.returnSubmittedDate;
    });
    saveDB(db);
    toast('Pengajuan pengembalian event ditolak Admin, kembali ke status Sedang Dipinjam.', 'warning');
    renderPage('returns');
    renderSidebar();
}

// [Peminjaman Event › Pengembalian › Persetujuan Manajemen] Manajemen menyetujui pengembalian event (final)
function approveEventReturnManajemen(eventId) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_manajemen_pengembalian');
    if (!items.length) return;
    items.forEach(loan => {
        const condition = loan.pendingCondition;
        loan.status = 'dikembalikan';
        loan.returnDate = todayStr();
        loan.condition = condition;
        if (Array.isArray(loan.pendingIssues)) loan.issues = loan.pendingIssues.map(k => Object.assign({}, k));
        loan.returnNotes = loan.pendingReturnNotes || '';
        loan.processedBy = loan.returnSubmittedBy;
        loan.returnApprovedBy = currentUser().name;
        finalizeProblemReturn(db, loan, condition);
        clearPendingReturnFields(loan);
    });
    saveDB(db);
    toast(`Pengembalian event "${items[0].eventName}" disetujui Manajemen & seluruh barang diproses.`);
    renderPage('returns');
    renderSidebar();
}

// [Peminjaman Event › Pengembalian › Persetujuan Manajemen] Manajemen menolak pengembalian event
function rejectEventReturnManajemen(eventId) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB();
    const items = db.loans.filter(l => l.eventId === eventId && l.status === 'menunggu_manajemen_pengembalian');
    if (!items.length) return;
    if (!confirm('Tolak pengajuan pengembalian event ini? Semua barang akan kembali berstatus Sedang Dipinjam.')) return;
    items.forEach(loan => {
        loan.status = 'dipinjam';
        clearPendingReturnFields(loan);
        delete loan.returnSubmittedBy; delete loan.returnSubmittedDate; delete loan.adminReturnApprovedBy; delete loan.adminReturnApprovedDate;
    });
    saveDB(db);
    toast('Pengajuan pengembalian event ditolak Manajemen, kembali ke status Sedang Dipinjam.', 'warning');
    renderPage('returns');
    renderSidebar();
}

// ======================================================================
// HALAMAN: PEMBELIAN BARANG
// ======================================================================
// [Pembelian Barang › Tabel] Badge kondisi (new/second) beserta catatan minus
const purchaseConditionHtml = p => `${unitStatusBadge(p.condition || 'new')}${p.conditionNote ? `<br><small class="text-muted">${escapeHtml(p.conditionNote)}</small>` : ''}`;

// [Pembelian Barang › Invoice] Foto invoice milik satu pembelian; baris lain dalam transaksi yang sama merujuk ke baris pertama lewat invoiceRef
function purchaseInvoice(db, p) {
    if (p.invoicePhoto) return p.invoicePhoto;
    const source = p.invoiceRef && db.purchases.find(x => x.id === p.invoiceRef);
    return source ? source.invoicePhoto : null;
}

// [Pembelian Barang › Card] Satu pembelian: tanggal, nama barang + jumlah, supplier + total, lalu detail invoice
function purchaseCard(p, unitOf, invoice) {
    const price = Number(p.price) || 0;
    return rcCard({
        date: fmtDate(p.date), code: p.code || '-', badges: unitStatusBadge(p.condition || 'new'),
        title: escapeHtml(p.itemName), titleRight: `${p.qty} ${escapeHtml(unitOf[p.itemId] || 'pcs')}`, titleSub: `${fmtRupiah(price)} /satuan`,
        left: escapeHtml(p.supplier || '-'), right: `Total ${fmtRupiah(price * p.qty)}`,
        foot: { icon: 'receipt', label: 'Detail', right: invoice ? 'Invoice' : '' },
        detail: `<dl class="rc-facts">
                <div><dt>ID Barang</dt><dd>${escapeHtml(p.itemId)}</dd></div>
                <div><dt>Dicatat oleh</dt><dd>${escapeHtml(p.addedBy || '-')}</dd></div>
            </dl>`
            + unitBlockHtml('Unit masuk', p.itemId, p.unitNos)
            + (p.conditionNote ? rcNoteHtml('Catatan minus (second)', p.conditionNote) : '')
            + `<div class="rc-detail-note"><b>Foto invoice</b>${invoice ? `<img src="${invoice}" class="thumb" onclick="viewInvoice('${p.id}')" title="Lihat invoice">` : '-'}</div>`
    });
}

// [Pembelian Barang] Header, filter, dan kartu pembelian
function renderPurchasesPage() {
    if (!hasRole('admin', 'manajemen')) return `<p class="text-muted">Anda tidak memiliki akses ke halaman ini.</p>`;
    const db = getDB();
    const F = filterState('purchases');
    const unitOf = {};
    db.items.forEach(i => { unitOf[i.id] = i.unit || 'pcs'; });
    const rows = db.purchases
        .filter(p => dateMatches(F, p.date) && queryMatches(F.q, [p.code, p.itemName, p.itemId, p.supplier]))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    return `
    <div class="page-header">
        <p>Catat pembelian barang untuk menambah stok. Satu transaksi bisa berisi banyak barang, lengkap dengan foto invoice.</p>
        <button class="btn btn-primary" onclick="openPurchaseForm()"><i data-lucide="plus"></i>Catat Pembelian</button>
    </div>
    ${filterBar('purchases', { placeholder: 'Cari ID Form / barang / supplier', years: yearOptions(db.purchases.map(p => p.date)) })}
    ${rcList(rows.map(p => purchaseCard(p, unitOf, purchaseInvoice(db, p))), 'Tidak ada data pembelian.')}`;
}

// [Pembelian Barang › Form] Nomor urut kartu barang; dipakai sebagai awalan ID kolom (pr1-qty, pr2-qty, dst.)
let purchaseRowSeq = 0;

// [Pembelian Barang › Form] Satu kartu barang: pilih barang lama atau isi data barang baru, lalu jumlah, harga, kondisi, dan tanggal
function purchaseRowHtml(r) {
    const pre = `pr${r}`;
    const search = itemSearchHtml(`${pre}-item`, { items: () => getDB().items, allowNew: true, initial: ITEM_SEARCH_NEW, onPick: () => togglePurchaseNewItem(r) });
    return `<article class="pr-row" id="${pre}-row" data-row="${r}">
        <header class="pr-row-head">
            <h5 class="pr-row-title">Barang <span class="pr-no"></span></h5>
            <button type="button" class="btn-icon text-danger pr-row-remove" title="Hapus barang ini" onclick="removePurchaseRow(${r})"><i data-lucide="trash-2"></i></button>
        </header>
        <div class="form-group"><label for="${pre}-item-search">Cari barang</label>${search}</div>

        <div class="form-panel" id="${pre}-newitem">
            <div class="form-panel-title"><i data-lucide="package-plus"></i>Data Barang Baru</div>
            <div class="form-grid">
                <div class="form-group span-2"><label for="${pre}-newid">ID Barang</label>
                    <input type="text" id="${pre}-newid" placeholder="Kosongkan = otomatis" autocomplete="off">
                    <small class="text-muted">Contoh AK0019. Huruf, angka, titik, strip, atau garis bawah. Harus unik.</small></div>
                <div class="form-group span-2"><label for="${pre}-newname">Nama Barang</label><input type="text" id="${pre}-newname" placeholder="Nama barang baru"></div>
                <div class="form-group"><label for="${pre}-newcategory">Kategori</label>
                    <input type="text" id="${pre}-newcategory" list="category-options" placeholder="Pilih atau ketik baru" autocomplete="off"></div>
                <div class="form-group"><label for="${pre}-newunit">Satuan</label><input type="text" id="${pre}-newunit" value="pcs"></div>
                <div class="form-group"><label for="${pre}-newlocation">Lokasi (Gudang)</label><input type="text" id="${pre}-newlocation" placeholder="cth: Gudang Utama"></div>
                <div class="form-group"><label for="${pre}-newrack">Rak</label><input type="text" id="${pre}-newrack" placeholder="cth: Rak 1"></div>
                <div class="form-group"><label for="${pre}-newminstock">Stok Minimum</label><input type="number" id="${pre}-newminstock" min="0" value="1"></div>
                <div class="form-group"><label for="${pre}-electype">Tipe Elektronik</label>
                    <select id="${pre}-electype" onchange="toggleElecCodeField('${pre}')">
                        <option value="" selected>Bukan elektronik</option>
                        <option value="alat_kerja">Alat Kerja (kode khusus)</option>
                        <option value="alat_lain">Alat Lain (kode khusus)</option>
                    </select></div>
                <div class="form-group span-2" id="${pre}-eleccode-wrap" style="display:none;">
                    <label for="${pre}-eleccode">Kode Khusus Elektronik</label>
                    <div class="input-action">
                        <input type="text" id="${pre}-eleccode" placeholder="cth: AK-001">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="generateElecCode('${pre}', purchaseElecCodeOffset('${pre}'))">Generate</button>
                    </div></div>
                <label class="check-row span-2"><input type="checkbox" id="${pre}-newconsumable">
                    <span><b>Barang Habis Pakai / ATK</b><small>Bisa dilaporkan Habis Pakai dan berstatus Habis Terpakai.</small></span></label>
            </div>
        </div>

        <div class="form-grid pr-purchase">
            <div class="form-group"><label for="${pre}-qty">Jumlah</label><input type="number" id="${pre}-qty" min="1" value="1" required oninput="updatePurchaseTotals()"></div>
            <div class="form-group"><label for="${pre}-price">Harga Satuan (Rp)</label><input type="number" id="${pre}-price" min="0" value="0" required oninput="updatePurchaseTotals()"></div>
            <div class="form-group"><label for="${pre}-condition">Kondisi</label>
                <select id="${pre}-condition" onchange="togglePurchaseConditionNote(${r})"><option value="new">New</option><option value="second">Second</option></select></div>
            <div class="form-group"><label for="${pre}-date">Tanggal</label><input type="date" id="${pre}-date" value="${todayStr()}" required></div>
            <div class="form-group span-2 hidden" id="${pre}-condition-note-group"><label for="${pre}-condition-note">Catatan Minus Barang Second</label>
                <input type="text" id="${pre}-condition-note" placeholder="cth: baret di bodi, baterai drop"></div>
            <div class="total-preview span-2"><span>Total barang ini</span><b id="${pre}-total">${fmtRupiah(0)}</b></div>
        </div>
    </article>`;
}

// [Pembelian Barang › Form] Form baru hanya tampil bila memilih "+ Barang baru"
function togglePurchaseNewItem(r) {
    const isNew = document.getElementById(`pr${r}-item`).value === '__new__';
    document.getElementById(`pr${r}-newitem`).classList.toggle('hidden', !isNew);
}

// [Pembelian Barang › Form] Catatan minus wajib dan tampil hanya untuk kondisi second
function togglePurchaseConditionNote(r) {
    const isSecond = document.getElementById(`pr${r}-condition`).value === 'second';
    document.getElementById(`pr${r}-condition-note-group`).classList.toggle('hidden', !isSecond);
    document.getElementById(`pr${r}-condition-note`).required = isSecond;
}

// [Pembelian Barang › Form] Kode elektronik otomatis: hitung juga kartu barang baru lain di form yang sama dengan tipe yang sama
function purchaseElecCodeOffset(pre) {
    const type = document.getElementById(`${pre}-electype`).value;
    return [...document.querySelectorAll('#pr-rows .pr-row')]
        .filter(row => `pr${row.dataset.row}` !== pre && document.getElementById(`pr${row.dataset.row}-item`).value === '__new__'
            && document.getElementById(`pr${row.dataset.row}-electype`).value === type
            && document.getElementById(`pr${row.dataset.row}-eleccode`).value).length;
}

// [Pembelian Barang › Form] Nomor urut kartu dan jumlah barang mengikuti isi form
function renumberPurchaseRows() {
    const rows = document.querySelectorAll('#pr-rows .pr-row');
    rows.forEach((row, i) => { row.querySelector('.pr-no').textContent = '#' + (i + 1); });
    document.getElementById('pr-count').textContent = rows.length + ' barang';
}

// [Pembelian Barang › Form] Total tiap barang dan total seluruh transaksi ikut berubah saat jumlah atau harga diisi
function updatePurchaseTotals() {
    let grand = 0;
    document.querySelectorAll('#pr-rows .pr-row').forEach(row => {
        const pre = `pr${row.dataset.row}`;
        const total = (Number(document.getElementById(`${pre}-qty`).value) || 0) * (Number(document.getElementById(`${pre}-price`).value) || 0);
        document.getElementById(`${pre}-total`).textContent = fmtRupiah(total);
        grand += total;
    });
    document.getElementById('p-grand-total').textContent = fmtRupiah(grand);
}

// [Pembelian Barang › Form] Tambah satu kartu barang di akhir daftar
function addPurchaseRow() {
    document.getElementById('pr-rows').insertAdjacentHTML('beforeend', purchaseRowHtml(++purchaseRowSeq));
    renumberPurchaseRows();
    updatePurchaseTotals();
    if (window.lucide) lucide.createIcons();
}

// [Pembelian Barang › Form] Hapus kartu barang; minimal satu kartu harus tersisa
function removePurchaseRow(r) {
    if (document.querySelectorAll('#pr-rows .pr-row').length <= 1) { toast('Minimal satu barang.', 'warning'); return; }
    document.getElementById(`pr${r}-row`).remove();
    renumberPurchaseRows();
    updatePurchaseTotals();
}

// [Pembelian Barang › Form] Form catat pembelian: satu transaksi bisa berisi banyak barang; supplier dan foto invoice berlaku untuk semua barang
function openPurchaseForm() {
    pendingInvoiceData = null;
    purchaseRowSeq = 0;
    openModal('Catat Pembelian Barang', `
        <form id="purchase-form" class="pf" onsubmit="submitPurchaseForm(event)">
            <datalist id="category-options">${itemCategories().map(c => `<option value="${escapeHtml(c)}"></option>`).join('')}</datalist>
            <section class="form-section">
                <h4 class="form-section-title">Daftar Barang <span class="badge badge-info" id="pr-count">0 barang</span></h4>
                <div id="pr-rows"></div>
                <button type="button" class="btn btn-secondary btn-block" onclick="addPurchaseRow()"><i data-lucide="plus"></i>Tambah Barang</button>
            </section>

            <section class="form-section">
                <h4 class="form-section-title">Transaksi</h4>
                <div class="form-group"><label for="p-supplier">Supplier</label><input type="text" id="p-supplier" placeholder="Nama supplier"></div>
                <div class="total-preview"><span>Total pembelian</span><b id="p-grand-total">${fmtRupiah(0)}</b></div>
            </section>

            <section class="form-section">
                <h4 class="form-section-title">Foto Invoice</h4>
                <div class="upload-row">
                    <div class="upload-box" onclick="document.getElementById('p-invoice-file').click()"><i data-lucide="upload"></i><div>Unggah dari galeri</div></div>
                    <div class="upload-box" onclick="capturePurchaseInvoicePhoto()"><i data-lucide="camera"></i><div>Ambil foto langsung</div></div>
                </div>
                <input type="file" id="p-invoice-file" accept="image/*" class="hidden" onchange="previewInvoice(event)">
                <img id="p-invoice-preview" class="upload-preview hidden">
            </section>
            <button type="submit" class="btn btn-primary btn-block">Simpan &amp; Update Stok</button>
        </form>
    `);
    addPurchaseRow();
}

// [Pembelian Barang › Form › Foto Invoice] Foto invoice yang belum disimpan
let pendingInvoiceData = null;

// [Pembelian Barang › Form › Foto Invoice] Ambil foto invoice dari kamera
function capturePurchaseInvoicePhoto() {
    openCameraCapture((dataUrl) => {
        pendingInvoiceData = dataUrl;
        const img = document.getElementById('p-invoice-preview');
        if (img) { img.src = dataUrl; img.classList.remove('hidden'); }
    }, 'Ambil Foto Invoice');
}

// [Pembelian Barang › Form › Foto Invoice] Pratinjau foto invoice dari galeri
function previewInvoice(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
        pendingInvoiceData = ev.target.result;
        const img = document.getElementById('p-invoice-preview');
        img.src = pendingInvoiceData;
        img.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// [Pembelian Barang › Form] Baca dan validasi satu kartu barang. Hasil: { error } atau { item | newItem, qty, price, condition, conditionNote, date }
function readPurchaseRow(db, r, label, usedNewIds) {
    const pre = `pr${r}`;
    const qty = Number(document.getElementById(`${pre}-qty`).value);
    const price = Number(document.getElementById(`${pre}-price`).value);
    const condition = document.getElementById(`${pre}-condition`).value;
    const conditionNote = condition === 'second' ? fieldValue(`${pre}-condition-note`) : '';
    const date = document.getElementById(`${pre}-date`).value;
    if (!(qty >= 1)) return { error: label + 'Jumlah minimal 1.' };
    if (condition === 'second' && !conditionNote) return { error: label + 'Barang second wajib diberi catatan minusnya.' };
    const common = { qty, price, condition, conditionNote, date };

    const selected = document.getElementById(`${pre}-item`).value;
    if (!selected) return { error: label + 'Pilih barang dari hasil pencarian, atau pilih "+ Barang baru".' };
    if (selected !== '__new__') {
        const item = db.items.find(i => i.id === selected);
        return item ? { ...common, item } : { error: label + 'Barang tidak ditemukan.' };
    }
    const name = fieldValue(`${pre}-newname`);
    if (!name) return { error: label + 'Nama barang baru wajib diisi.' };
    const newId = fieldValue(`${pre}-newid`);
    const idError = newId ? validateItemId(db, newId, '') : '';
    if (idError) return { error: label + idError };
    if (newId && usedNewIds.has(newId.toLowerCase())) return { error: `${label}ID "${newId}" dipakai dua kali di form ini.` };
    if (newId) usedNewIds.add(newId.toLowerCase());
    return {
        ...common,
        newItem: {
            id: newId || uid('itm'), name, category: fieldValue(`${pre}-newcategory`), stock: 0,
            unit: fieldValue(`${pre}-newunit`) || 'pcs', location: fieldValue(`${pre}-newlocation`), rack: fieldValue(`${pre}-newrack`),
            minStock: Number(document.getElementById(`${pre}-newminstock`).value) || 1, units: [],
            electronicType: fieldValue(`${pre}-electype`), electronicCode: fieldValue(`${pre}-eleccode`),
            isConsumable: document.getElementById(`${pre}-newconsumable`).checked
        }
    };
}

// [Pembelian Barang › Form] Simpan transaksi: semua kartu divalidasi dulu (tidak ada yang tersimpan bila satu kartu salah), lalu tiap barang jadi satu catatan pembelian
function submitPurchaseForm(e) {
    e.preventDefault();
    const db = getDB();
    const rows = [...document.querySelectorAll('#pr-rows .pr-row')];
    if (!rows.length) { toast('Tambahkan minimal satu barang.', 'danger'); return; }
    const entries = [], usedNewIds = new Set();
    for (let i = 0; i < rows.length; i++) {
        const entry = readPurchaseRow(db, rows[i].dataset.row, `Barang #${i + 1}: `, usedNewIds);
        if (entry.error) { toast(entry.error, 'danger'); return; }
        entries.push(entry);
    }
    const supplier = fieldValue('p-supplier');
    const trxId = uid('trx');
    let firstId = null;
    entries.forEach(en => {
        const item = en.item || en.newItem;
        if (en.newItem) db.items.push(item);
        item.stock += en.qty;
        const addedUnits = appendUnits(item, en.qty, { status: en.condition, price: en.price || '', note: en.conditionNote });
        const id = uid('pur');
        db.purchases.push({
            id, trxId, itemId: item.id, itemName: item.name, qty: en.qty, price: en.price,
            condition: en.condition, conditionNote: en.conditionNote, unitNos: addedUnits.map(u => u.no),
            supplier, date: en.date,
            invoicePhoto: firstId ? null : (pendingInvoiceData || null),
            invoiceRef: firstId || undefined,
            addedBy: currentUser().name
        });
        if (!firstId) firstId = id;
    });
    pendingInvoiceData = null;
    saveDB(db);
    closeModal();
    toast(`${entries.length} barang dicatat & stok diperbarui.`);
    renderPage('purchases');
}

// [Pembelian Barang › Tabel] Lihat foto invoice
function viewInvoice(purchaseId) {
    const db = getDB();
    const p = db.purchases.find(x => x.id === purchaseId);
    const invoice = p && purchaseInvoice(db, p);
    if (!invoice) return;
    openModal('Foto Invoice - ' + p.itemName, `<img src="${invoice}" class="invoice-full" alt="Foto invoice">`);
}

// ======================================================================
// HALAMAN: PENGAJUAN PEMBELIAN
// ======================================================================
// [Pengajuan Pembelian › Card] Tanggal dan status, nama barang + jumlah, diajukan oleh, lalu detail (alasan, lampiran), aksi dan cetak
function requestCard(r) {
    const count = r.attachments ? r.attachments.length : 0;
    const decided = r.status !== 'pending' && r.approvedBy ? rcNoteHtml('Diputuskan oleh', `${r.approvedBy}${r.decisionDate ? ' · ' + fmtDate(r.decisionDate) : ''}`) : '';
    return rcCard({
        date: fmtDate(r.date), code: [r.code, r.customNo || r.id].filter(Boolean).join(' · '), badges: requestStatusBadge(r.status),
        title: `${escapeHtml(r.itemName)}${r.itemCode ? ` <span class="text-muted">(${escapeHtml(r.itemCode)})</span>` : ''}`,
        titleRight: `${r.qty} Unit`, titleSub: r.estPrice ? `${fmtRupiah(r.estPrice)} /unit` : '',
        extra: `<i data-lucide="user-circle"></i><span>Diajukan oleh: <strong>${escapeHtml(r.requestedBy)}</strong></span>`,
        foot: { icon: 'image', label: 'Detail', right: count ? `${count} lampiran` : '' },
        detail: rcNoteHtml('Alasan / keterangan', r.reason) + decided
            + (count ? `<div class="rc-actions"><button class="btn btn-sm" onclick="viewRequestAttachments('${r.id}')"><i data-lucide="eye"></i>Lihat foto / lampiran</button></div>` : ''),
        actions: `${hasRole('manajemen') && r.status === 'pending' ? `
            <button class="btn btn-sm btn-success" onclick="updateRequestStatus('${r.id}','disetujui')"><i data-lucide="check"></i>Setujui</button>
            <button class="btn btn-sm btn-danger" onclick="updateRequestStatus('${r.id}','ditolak')"><i data-lucide="x"></i>Tolak</button>` : ''}
            <button class="btn btn-sm" onclick="printRequest('${r.id}')"><i data-lucide="printer"></i>Cetak</button>`
    });
}

// [Pengajuan Pembelian] Header, filter, dan kartu pengajuan
function renderRequestsPage() {
    const db = getDB();
    const isManagerLevel = hasRole('admin', 'manajemen');
    const list = isManagerLevel ? db.requests : db.requests.filter(r => r.requestedBy === currentUser().name);
    const F = filterState('requests');
    const rows = list
        .filter(r => dateMatches(F, r.date) && queryMatches(F.q, [r.code, r.customNo, r.id, r.itemName, r.itemCode, r.requestedBy]))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    return `
    <div class="page-header">
        <p>Ajukan permintaan pembelian barang. ${hasRole('manajemen') ? 'Sebagai Manajemen, Anda dapat menyetujui/menolak pengajuan.' : ''}</p>
        <button class="btn btn-primary" onclick="openRequestForm()"><i data-lucide="plus"></i>Buat Pengajuan</button>
    </div>
    ${filterBar('requests', { placeholder: 'Cari ID / no. pengajuan / barang / pemohon', years: yearOptions(list.map(r => r.date)) })}
    ${rcList(rows.map(requestCard), 'Tidak ada pengajuan.')}`;
}

// [Pengajuan Pembelian › Card] Badge status pengajuan
function requestStatusBadge(status) {
    if (status === 'disetujui') return '<span class="badge badge-success">Disetujui</span>';
    if (status === 'ditolak') return '<span class="badge badge-danger">Ditolak</span>';
    return '<span class="badge badge-warning">Menunggu</span>';
}

// [Pengajuan Pembelian › Form] Form buat pengajuan beserta lampiran
function openRequestForm() {
    openModal('Buat Pengajuan Pembelian', `
        <form id="request-form" onsubmit="submitRequestForm(event)">
            <div class="form-row">
                <div class="form-group"><label>No. Pengajuan (opsional, kustom)</label><input type="text" id="r-customno" placeholder="kosongkan untuk otomatis"></div>
                <div class="form-group"><label>Kode Barang (opsional, kustom)</label><input type="text" id="r-itemcode" placeholder="cth: ES0010"></div>
            </div>
            <div class="form-group"><label>Nama Barang</label><input type="text" id="r-name" required></div>
            <div class="form-row">
                <div class="form-group"><label>Jumlah</label><input type="number" id="r-qty" min="1" value="1" required></div>
                <div class="form-group"><label>Perkiraan Harga (Rp, opsional)</label><input type="number" id="r-price" min="0" value="0"></div>
            </div>
            <div class="form-group"><label>Alasan / Keterangan</label><textarea id="r-reason" placeholder="cth: stok habis, kebutuhan proyek X" required></textarea></div>
            <div class="form-group">
                <label>Foto/Dokumen Pendukung (opsional, maks ${ATTACHMENT_MAX_COUNT} file, @${fmtFileSize(ATTACHMENT_MAX_SIZE)} per file)</label>
                <div style="display:flex;gap:8px;">
                    <div class="upload-box" style="flex:1;" onclick="document.getElementById('r-attachment-input').click()">
                        <i data-lucide="upload"></i><div>Unggah file (PNG/JPG/WebP/PDF)</div>
                    </div>
                    <div class="upload-box" style="flex:1;" onclick="openCameraCapture(addCapturedPhotoToRequest, 'Ambil Foto Barang / Penawaran')">
                        <i data-lucide="camera"></i><div>Ambil foto langsung</div>
                    </div>
                </div>
                <input type="file" id="r-attachment-input" class="hidden" multiple
                       accept="image/png,image/jpeg,image/webp,application/pdf"
                       onchange="onRequestFilesSelected(event)">
                <div id="r-attachment-preview" class="attachment-grid"></div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Ajukan</button>
        </form>
    `);
    pendingRequestAttachments = [];
    renderRequestAttachmentPreview();
}
// [Pengajuan Pembelian › Form › Lampiran] Lampiran yang sedang disusun
let pendingRequestAttachments = [];

// [Pengajuan Pembelian › Form › Lampiran] Proses file yang dipilih
function onRequestFilesSelected(e) {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    for (const file of files) {
        if (pendingRequestAttachments.length >= ATTACHMENT_MAX_COUNT) {
            toast(`Maksimal ${ATTACHMENT_MAX_COUNT} lampiran per pengajuan.`, 'warning');
            break;
        }
        addValidatedAttachment(file, null);
    }
}

// [Pengajuan Pembelian › Form › Lampiran] Tambah lampiran setelah validasi tipe dan ukuran
function addValidatedAttachment(file, replaceId) {
    if (!ATTACHMENT_ALLOWED_TYPES.includes(file.type)) {
        toast(`Format "${file.name}" tidak didukung. Gunakan PNG, JPG, WebP, atau PDF.`, 'danger');
        return;
    }
    if (file.size > ATTACHMENT_MAX_SIZE) {
        toast(`"${file.name}" melebihi batas ${fmtFileSize(ATTACHMENT_MAX_SIZE)}.`, 'danger');
        return;
    }
    const reader = new FileReader();
    reader.onload = function (ev) {
        const entry = { id: replaceId || uid('att'), name: file.name, type: file.type, size: file.size, dataUrl: ev.target.result };
        if (replaceId) {
            const idx = pendingRequestAttachments.findIndex(a => a.id === replaceId);
            if (idx > -1) pendingRequestAttachments[idx] = entry;
        } else {
            pendingRequestAttachments.push(entry);
        }
        renderRequestAttachmentPreview();
    };
    reader.readAsDataURL(file);
}

// [Pengajuan Pembelian › Form › Lampiran] Pratinjau lampiran
function renderRequestAttachmentPreview() {
    const wrap = document.getElementById('r-attachment-preview');
    if (!wrap) return;
    wrap.innerHTML = pendingRequestAttachments.map(a => `
        <div class="attachment-item">
            ${isImageAttachment(a.type)
                ? `<img src="${a.dataUrl}" onclick="openAttachmentLightbox('${a.dataUrl}','${escapeHtml(a.name)}','${a.type}')">`
                : `<div class="file-badge" onclick="openAttachmentLightbox('${a.dataUrl}','${escapeHtml(a.name)}','${a.type}')"><i data-lucide="file-text"></i>${escapeHtml(a.name)}</div>`}
            <button type="button" class="attachment-remove" title="Hapus" onclick="removeRequestAttachment('${a.id}')">&times;</button>
            <div class="attachment-replace" onclick="triggerReplaceAttachment('${a.id}')">Ganti</div>
        </div>`).join('');
    if (window.lucide) lucide.createIcons();
}

// [Pengajuan Pembelian › Form › Lampiran] Hapus satu lampiran
function removeRequestAttachment(attId) {
    pendingRequestAttachments = pendingRequestAttachments.filter(a => a.id !== attId);
    renderRequestAttachmentPreview();
}

// [Pengajuan Pembelian › Form › Lampiran] Ganti satu lampiran
function triggerReplaceAttachment(attId) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,application/pdf';
    input.onchange = (e) => { if (e.target.files[0]) addValidatedAttachment(e.target.files[0], attId); };
    input.click();
}

// [Pengajuan Pembelian, Pembelian Barang, Barang Rusak, Barang Hilang, Riwayat Aktivitas] Pratinjau foto/lampiran ukuran besar
function openAttachmentLightbox(dataUrl, name, type) {
    if (type === 'application/pdf') { window.open(dataUrl, '_blank'); return; }
    openModal(name, `<img src="${dataUrl}" style="width:100%;border-radius:8px;">`);
}

// [Pengajuan Pembelian › Tabel › Detail] Lihat semua lampiran sebuah pengajuan
function viewRequestAttachments(reqId) {
    const db = getDB();
    const r = db.requests.find(x => x.id === reqId);
    if (!r || !r.attachments || !r.attachments.length) return;
    const grid = r.attachments.map(a => `
        <div class="attachment-item" style="width:110px;height:110px;">
            ${isImageAttachment(a.type)
                ? `<img src="${a.dataUrl}" onclick="openAttachmentLightbox('${a.dataUrl}','${escapeHtml(a.name)}','${a.type}')">`
                : `<div class="file-badge" onclick="openAttachmentLightbox('${a.dataUrl}','${escapeHtml(a.name)}','${a.type}')"><i data-lucide="file-text"></i>${escapeHtml(a.name)}</div>`}
        </div>`).join('');
    openModal('Detail - ' + (r.customNo || r.id), `<div class="attachment-grid">${grid}</div>`);
    if (window.lucide) lucide.createIcons();
}

// [Pengajuan Pembelian › Form] Simpan pengajuan
function submitRequestForm(e) {
    e.preventDefault();
    const db = getDB();
    db.requests.push({
        id: uid('req'),
        customNo: document.getElementById('r-customno').value.trim(),
        itemCode: document.getElementById('r-itemcode').value.trim(),
        itemName: document.getElementById('r-name').value.trim(),
        qty: Number(document.getElementById('r-qty').value),
        estPrice: Number(document.getElementById('r-price').value) || 0,
        reason: document.getElementById('r-reason').value.trim(),
        attachments: pendingRequestAttachments,
        requestedBy: currentUser().name, date: todayStr(), status: 'pending'
    });
    pendingRequestAttachments = [];
    saveDB(db);
    closeModal();
    toast('Pengajuan pembelian berhasil dikirim.');
    renderPage('requests');
    renderSidebar();
}

// [Pengajuan Pembelian › Tabel] Manajemen menyetujui atau menolak
function updateRequestStatus(reqId, status) {
    const db = getDB();
    const r = db.requests.find(x => x.id === reqId);
    r.status = status;
    r.approvedBy = currentUser().name;
    r.decisionDate = todayStr();
    saveDB(db);
    toast(status === 'disetujui' ? 'Pengajuan disetujui.' : 'Pengajuan ditolak.', status === 'disetujui' ? 'success' : 'warning');
    renderPage('requests');
    renderSidebar();
}

// [Pengajuan Pembelian › Tabel] Cetak form pengajuan
function printRequest(reqId) {
    const db = getDB();
    const r = db.requests.find(x => x.id === reqId);
    if (!r) return;
    const html = `
        <div style="text-align:center;margin-bottom:24px;">
            <h2 style="margin-bottom:4px;">FORM PENGAJUAN PEMBELIAN BARANG</h2>
            <p style="color:#555;">GudangKita - Sistem Manajemen Stok & Peminjaman</p>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
            <tr><td style="padding:6px 0;width:200px;"><strong>No. Pengajuan</strong></td><td>: ${escapeHtml(r.customNo || r.id)}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Tanggal Pengajuan</strong></td><td>: ${fmtDate(r.date)}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Diajukan Oleh</strong></td><td>: ${escapeHtml(r.requestedBy)}</td></tr>
            ${r.itemCode ? `<tr><td style="padding:6px 0;"><strong>Kode Barang</strong></td><td>: ${escapeHtml(r.itemCode)}</td></tr>` : ''}
            <tr><td style="padding:6px 0;"><strong>Nama Barang</strong></td><td>: ${escapeHtml(r.itemName)}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Jumlah</strong></td><td>: ${r.qty}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Perkiraan Harga</strong></td><td>: ${r.estPrice ? fmtRupiah(r.estPrice) : '-'}</td></tr>
            <tr><td style="padding:6px 0;vertical-align:top;"><strong>Alasan / Keterangan</strong></td><td>: ${escapeHtml(r.reason)}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Status</strong></td><td>: ${r.status === 'disetujui' ? 'DISETUJUI' : r.status === 'ditolak' ? 'DITOLAK' : 'MENUNGGU PERSETUJUAN'}</td></tr>
            ${r.approvedBy ? `<tr><td style="padding:6px 0;"><strong>Diputuskan Oleh</strong></td><td>: ${escapeHtml(r.approvedBy)} (${fmtDate(r.decisionDate)})</td></tr>` : ''}
        </table>
        ${r.attachments && r.attachments.length ? `
        <div style="margin:20px 0;">
            <p><strong>Lampiran Pendukung:</strong></p>
            ${r.attachments.map(a => isImageAttachment(a.type)
                ? `<img src="${a.dataUrl}" style="max-width:300px;max-height:220px;border:1px solid #000;margin:6px 10px 6px 0;">`
                : `<p style="margin:4px 0;">&#128206; ${escapeHtml(a.name)} <span style="color:#777;">(dokumen PDF, lihat file terpisah)</span></p>`
            ).join('')}
        </div>` : ''}
        <table style="width:100%;margin-top:60px;border-collapse:collapse;">
            <tr>
                <td style="width:33%;text-align:center;">Diajukan oleh,<br><br><br><br>(...........................)</td>
                <td style="width:33%;text-align:center;">Diperiksa Admin,<br><br><br><br>(...........................)</td>
                <td style="width:33%;text-align:center;">Disetujui Manajemen,<br><br><br><br>(...........................)</td>
            </tr>
        </table>
    `;
    document.getElementById('print-area').innerHTML = html;
    window.print();
}

// ======================================================================
// KOMPONEN CARI BARANG: kolom cari nama/ID barang ber-dropdown (seperti Peminjaman Event)
// ======================================================================
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Pengaturan tiap kolom cari: { items, allowNew, onPick }
const itemSearchConfig = {};
const ITEM_SEARCH_NEW = '__new__';
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Teks yang tampil di kolom setelah barang dipilih
const itemSearchLabel = item => `[${item.id}] ${item.name} (stok: ${item.stock} ${item.unit || ''})`;
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Kolom cari barang. Nilai terpilih (ID barang, atau __new__ untuk barang baru) disimpan di input tersembunyi ber-id sama
// opts: { items: () => daftar barang, allowNew: tampilkan "+ Barang baru", initial: nilai awal, onPick: dipanggil dengan nilai terpilih ('' bila pilihan dihapus) }
function itemSearchHtml(id, opts) {
    itemSearchConfig[id] = opts;
    const initialText = opts.initial === ITEM_SEARCH_NEW ? '+ Barang baru (belum ada di data)' : '';
    return `<div class="ev-item-search-wrap">
        <input type="text" id="${id}-search" value="${initialText}" placeholder="Cari nama atau ID barang..." autocomplete="off"
            oninput="onItemSearchInput('${id}', true)" onfocus="this.select(); onItemSearchInput('${id}', false, true)" onblur="hideItemSearchDelayed('${id}')">
        <input type="hidden" id="${id}" value="${opts.initial || ''}">
        <div class="ev-item-dropdown hidden" id="${id}-dropdown"></div>
    </div>`;
}
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Saring barang menurut kata kunci; mengetik menghapus pilihan sebelumnya
function onItemSearchInput(id, clearSelection, showAll) {
    const cfg = itemSearchConfig[id], input = document.getElementById(`${id}-search`), hidden = document.getElementById(id);
    if (!cfg || !input || !hidden) return;
    if (clearSelection && hidden.value) { hidden.value = ''; if (cfg.onPick) cfg.onPick(''); }
    const query = showAll ? '' : input.value.trim().toLowerCase();
    const found = cfg.items().filter(i => !query || i.name.toLowerCase().includes(query) || i.id.toLowerCase().includes(query)).slice(0, 50);
    const newEntry = cfg.allowNew ? `<div class="ev-item-dropdown-item ev-item-dropdown-new" onmousedown="event.preventDefault(); selectItemSearch('${id}', '${ITEM_SEARCH_NEW}')">
        <span class="ev-item-dropdown-name">+ Barang baru (belum ada di data)</span></div>` : '';
    const dropdown = document.getElementById(`${id}-dropdown`);
    dropdown.innerHTML = newEntry + (found.length ? found.map(i => `<div class="ev-item-dropdown-item" onmousedown="event.preventDefault(); selectItemSearch('${id}', '${escapeHtml(i.id)}')">
        <span class="ev-item-dropdown-name">${escapeHtml(i.name)}</span>
        <span class="ev-item-dropdown-meta">[${escapeHtml(i.id)}] &middot; stok: ${i.stock} ${escapeHtml(i.unit || '')}</span></div>`).join('')
        : '<div class="ev-item-dropdown-empty">Barang tidak ditemukan.</div>');
    dropdown.classList.remove('hidden');
}
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Pilih barang (atau barang baru) dari dropdown
function selectItemSearch(id, value) {
    const cfg = itemSearchConfig[id];
    if (!cfg) return;
    const item = value === ITEM_SEARCH_NEW ? null : cfg.items().find(i => i.id === value);
    if (value !== ITEM_SEARCH_NEW && !item) return;
    document.getElementById(id).value = value;
    document.getElementById(`${id}-search`).value = item ? itemSearchLabel(item) : '+ Barang baru (belum ada di data)';
    document.getElementById(`${id}-dropdown`).classList.add('hidden');
    if (cfg.onPick) cfg.onPick(value);
}
// [Form Catat Pembelian, Rusak/MT, Hilang, ATK › Cari Barang] Tutup dropdown setelah jeda (klik pada saran sempat diproses)
function hideItemSearchDelayed(id) {
    setTimeout(() => { const d = document.getElementById(`${id}-dropdown`); if (d) d.classList.add('hidden'); }, 150);
}

// ======================================================================
// LAPORAN PER UNIT: komponen pilih unit untuk form Rusak/MT, Hilang, dan ATK
// ======================================================================
// [Form Rusak/MT, Hilang, ATK › Pilih Unit] Pilihan unit per form: { itemSel, qtySel, itemId, nos }
let reportUnitPick = {};
// [Form Rusak/MT, Hilang, ATK › Pilih Unit] Kotak pilih unit (diisi lewat refreshReportUnits)
const reportUnitBoxHtml = prefix => `<div class="form-group">
    <label>Pilih Unit <span class="kendala-unit-count" id="${prefix}-ucount"></span></label>
    <div id="${prefix}-units"></div>
</div>`;
// [Form Rusak/MT, Hilang, ATK › Pilih Unit] Gambar ulang daftar unit sesuai barang dan jumlah yang diisi (hanya unit yang tersedia)
function refreshReportUnits(prefix, itemSel, qtySel) {
    const box = document.getElementById(`${prefix}-units`);
    if (!box) return;
    const db = getDB(), item = db.items.find(i => i.id === fieldValue(itemSel));
    const qty = Math.floor(Number(fieldValue(qtySel)) || 0);
    const st = reportUnitPick[prefix] = Object.assign(reportUnitPick[prefix] || { nos: [] }, { itemSel, qtySel });
    if (st.itemId !== (item ? item.id : '')) { st.itemId = item ? item.id : ''; st.nos = []; }
    const pool = item ? availableUnits(db, item) : [];
    st.nos = st.nos.filter(no => pool.some(u => u.no === no)).slice(0, Math.max(qty, 0));
    if (!item) box.innerHTML = '<div class="kendala-hint">Pilih barang dulu, lalu pilih unitnya.</div>';
    else if (!pool.length) box.innerHTML = '<div class="kendala-hint">Barang ini belum punya unit yang tersedia, laporan dicatat berdasarkan jumlah saja.</div>';
    else if (qty < 1) box.innerHTML = '<div class="kendala-hint">Isi jumlah dulu, lalu pilih unitnya.</div>';
    else box.innerHTML = unitPickCardsHtml(pool, st.nos, qty, no => `toggleReportUnit('${prefix}','${no}',this.checked)`);
    const counter = document.getElementById(`${prefix}-ucount`);
    if (counter) counter.textContent = pool.length && qty >= 1 ? `${st.nos.length} / ${qty} dipilih` : '';
}
// [Form Rusak/MT, Hilang, ATK › Pilih Unit] Centang atau lepas unit (maksimal sesuai jumlah)
function toggleReportUnit(prefix, no, checked) {
    const st = reportUnitPick[prefix];
    if (!st) return;
    const qty = Math.floor(Number(fieldValue(st.qtySel)) || 0);
    if (checked && st.nos.length >= qty) { refreshReportUnits(prefix, st.itemSel, st.qtySel); return; }
    st.nos = checked ? [...st.nos, no] : st.nos.filter(x => x !== no);
    st.nos.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    refreshReportUnits(prefix, st.itemSel, st.qtySel);
}
// [Form Rusak/MT, Hilang, ATK › Pilih Unit] Unit terpilih saat simpan; { ok, nos } atau { ok: false, msg }. Barang tanpa unit tersedia dicatat per jumlah
function reportUnitSelection(prefix, db, item, qty) {
    const pool = item ? availableUnits(db, item) : [];
    if (!pool.length) return { ok: true, nos: [] };
    if (qty > pool.length) return { ok: false, msg: `Unit yang tersedia untuk "${item.name}" hanya ${pool.length}.` };
    const st = reportUnitPick[prefix] || { nos: [] };
    const nos = st.nos.filter(no => pool.some(u => u.no === no));
    if (nos.length !== qty) return { ok: false, msg: `Pilih ${qty} unit untuk "${item.name}" (baru ${nos.length} dipilih).` };
    return { ok: true, nos };
}
// [Form Rusak/MT, Hilang, ATK › Simpan] Satu catatan per unit terpilih; tanpa unit tetap satu catatan dengan jumlah
const reportUnitRecords = (item, qty, nos, build) => nos.length
    ? nos.map(no => build({ qty: 1, unitNo: no, unitSnap: unitSnapshot(item, no) }))
    : [build({ qty })];
// [Rusak/MT, Hilang, ATK › Card & Detail] Unit sebuah catatan (kosong untuk catatan lama tanpa nomor unit)
const recordUnitHtml = r => r.unitNo ? unitDetailsHtml(r.itemId, [r.unitNo], { [r.unitNo]: r.unitSnap }) : '';
// [Rusak/MT, Hilang, ATK › Card] Angka di kanan judul: nomor unit bila ada, selain itu jumlah
const recordQtyLabel = r => r.unitNo ? `Unit ${escapeHtml(r.unitNo)}` : `${r.qty} Unit`;

// ======================================================================
// HALAMAN: BARANG RUSAK / MT
// ======================================================================
// [Barang Rusak/MT, Barang Hilang › Tabel & Detail] Label sumber catatan
const sourceLabel = r => r.source === 'pengembalian' ? 'Pengembalian' : (r.source === 'barang rusak/mt' ? 'Barang Rusak/MT' : 'Laporan Langsung');
// [Barang Rusak/MT › Tabel & Detail] Badge jenis (Rusak / MT)
const damageTypeBadge = d => d.type === 'mt' ? '<span class="badge badge-warning">MT</span>' : '<span class="badge badge-danger">Rusak</span>';
// [Barang Rusak/MT › Card] Tanggal, jenis dan status, nama barang + jumlah, sumber + ID barang, lalu kronologi dan tombol Detail
function damageCard(d) {
    return rcCard({
        date: fmtDate(d.date), code: d.code || '-', badges: `${damageTypeBadge(d)}${damageStatusBadge(damageStatusOf(d))}`,
        title: escapeHtml(d.itemName), titleRight: recordQtyLabel(d),
        left: sourceLabel(d), right: escapeHtml(d.itemId), extra: recordUnitHtml(d),
        note: `<strong>Kronologi:</strong> ${escapeHtml(d.description || '-')}`,
        foot: { icon: 'eye', label: 'Detail', onclick: `showDamageDetail('${d.id}')` }
    });
}

// [Barang Rusak/MT] Header, filter, dan kartu catatan
function renderDamagesPage() {
    if (!hasRole(...ROLE_ADM)) return `<p class="text-muted">Anda tidak memiliki akses ke halaman ini.</p>`;
    const db = getDB(), F = filterState('damages');
    const rows = db.damages
        .filter(d => dateMatches(F, d.date) && (!F.st || damageStatusOf(d) === F.st)
            && queryMatches(F.q, [d.code, d.itemName, d.itemId, d.unitNo, d.description, d.reportedBy]))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    return `<div class="page-header">
        <p>Catatan barang rusak / perlu maintenance, baik dari pengembalian pinjaman maupun laporan langsung.</p>
        <button class="btn btn-primary" onclick="openDamageForm()"><i data-lucide="plus"></i>Catat Barang Rusak/MT</button>
    </div>
    ${filterBar('damages', { placeholder: 'Cari ID Form / barang / kronologi', years: yearOptions(db.damages.map(d => d.date)),
        extra: filterSelect('damages', 'st', [['menunggu', 'Menunggu'], ['proses', 'Diproses'], ['selesai', 'Selesai Diperbaiki'], ['rusak', 'Rusak']], 'Semua status') })}
    ${rcList(rows.map(damageCard), 'Tidak ada catatan barang rusak/MT.')}`;
}

// [Barang Rusak/MT › Detail] Data lengkap, foto, dan ubah status
function showDamageDetail(id) {
    const d = getDB().damages.find(x => x.id === id);
    if (!d) return;
    const st = damageStatusOf(d), isFinal = ['selesai', 'rusak', 'hilang_permanen'].includes(st);
    const action = (status, label, cls) => d.status === status ? '' : `<button class="btn ${cls}" onclick="updateDamageStatus('${id}','${status}')">${label}</button>`;
    openModal('Detail Barang Rusak/MT ' + (d.code || ''), `<div class="detail-grid">
        <div><label>ID Form</label><b>${escapeHtml(d.code || '-')}</b></div><div><label>Tanggal</label>${fmtDate(d.date)}</div>
        <div><label>Barang</label>${escapeHtml(d.itemName)} (${escapeHtml(d.itemId)})</div><div><label>${d.unitNo ? 'Unit' : 'Jumlah'}</label>${d.unitNo ? escapeHtml(d.unitNo) : d.qty}</div>
        <div><label>Jenis</label>${damageTypeBadge(d)}</div><div><label>Sumber</label>${sourceLabel(d)}</div>
        <div><label>Pelapor</label>${escapeHtml(d.reportedBy || '-')}</div><div><label>Status</label>${st === 'rusak' ? '<span class="badge badge-danger">Rusak</span> <small class="text-muted">tidak dapat diperbaiki, tidak kembali ke stok</small>' : damageStatusBadge(st)}</div></div>
        ${d.unitNo ? `<p><label>Detail unit</label>${recordUnitHtml(d)}</p>` : ''}
        <p><label>Kronologi</label>${escapeHtml(d.description || '-')}</p>
        <p><label>Foto</label>${d.photo ? thumbHtml(d.photo) : 'Tidak ada foto.'}</p>
        ${isFinal ? '' : `<div class="modal-actions-stack">${action('proses', 'Sedang Diproses', 'btn-secondary')}
            ${action('selesai', 'Selesai Diperbaiki (kembali ke stok)', 'btn-success')}</div>`}`);
}

// [Barang Rusak/MT › Detail] Ubah status (selesai diperbaiki mengembalikan stok)
function updateDamageStatus(id, status) {
    const db = getDB(), d = db.damages.find(x => x.id === id);
    if (!d || !status) return;
    if (status === 'selesai') {
        const item = db.items.find(i => i.id === d.itemId);
        if (item) item.stock += d.qty;
    }
    d.status = status;
    saveDB(db);
    closeModal();
    renderPage('damages');
    toast('Status diperbarui.');
}

// [Barang Rusak/MT] Status efektif: jenis Rusak selalu final (tidak ada "rusak permanen"); data lama berstatus permanen/menunggu dibaca sebagai Rusak
const damageStatusOf = d => (d.type === 'rusak' && d.status !== 'selesai') ? 'rusak' : (d.status === 'permanen' ? 'rusak' : (d.status || 'menunggu'));
// [Barang Rusak/MT › Tabel & Detail] Badge status penanganan (jenis Rusak tidak butuh badge status; badge jenis sudah menjelaskan)
function damageStatusBadge(s) {
    if (s === 'rusak' || s === 'permanen') return '';
    if (s === 'selesai') return '<span class="badge badge-success">Selesai Diperbaiki</span>';
    if (s === 'proses') return '<span class="badge badge-info">Diproses</span>';
    if (s === 'hilang_permanen') return '<span class="badge badge-danger">Benar-benar Hilang</span>';
    return '<span class="badge badge-warning">Menunggu</span>';
}

// [Barang Rusak/MT › Form] Penjelasan singkat jenis: Rusak final, MT bisa kembali ke stok
const damageTypeHint = type => type === 'mt'
    ? 'MT: barang diperbaiki dulu, setelah selesai kembali ke stok.'
    : 'Rusak: tidak bisa diperbaiki dan tidak kembali ke stok.';
// [Barang Rusak/MT › Form] Form catat barang rusak/MT langsung
function openDamageForm() {
    const search = itemSearchHtml('d-item', { items: () => getDB().items, onPick: () => refreshReportUnits('d', 'd-item', 'd-qty') });
    openModal('Catat Barang Rusak / MT', `
        <form id="damage-form" onsubmit="submitDamageForm(event)">
            <div class="form-group"><label>Barang</label>${search}</div>
            <div class="form-row">
                <div class="form-group"><label>Jumlah</label><input type="number" id="d-qty" min="1" value="1" oninput="refreshReportUnits('d','d-item','d-qty')" required></div>
                <div class="form-group"><label>Jenis</label>
                    <select id="d-type" required onchange="document.getElementById('d-type-hint').textContent = damageTypeHint(this.value)"><option value="rusak">Rusak</option><option value="mt">Perlu Maintenance (MT)</option></select>
                </div>
            </div>
            <small id="d-type-hint" class="text-muted" style="display:block;margin:-6px 0 12px;">${damageTypeHint('rusak')}</small>
            ${reportUnitBoxHtml('d')}
            <div class="form-group"><label>Kronologi Kerusakan</label><textarea id="d-desc" required></textarea></div>
            <button type="submit" class="btn btn-primary btn-block">Simpan Catatan</button>
        </form>
    `);
    reportUnitPick.d = { nos: [] };
    refreshReportUnits('d', 'd-item', 'd-qty');
}

// [Barang Rusak/MT › Form] Simpan catatan dan pindahkan jumlah dari stok
function submitDamageForm(e) {
    e.preventDefault();
    const db = getDB();
    const item = db.items.find(i => i.id === document.getElementById('d-item').value);
    if (!item) { toast('Pilih barang dari hasil pencarian.', 'danger'); return; }
    const qty = Number(document.getElementById('d-qty').value);
    const pick = reportUnitSelection('d', db, item, qty);
    if (!pick.ok) { toast(pick.msg, 'danger'); return; }
    if (item && item.stock >= qty) item.stock -= qty;
    db.damages.push(...reportUnitRecords(item, qty, pick.nos, unit => Object.assign({
        id: uid('dmg'), itemId: item.id, itemName: item.name,
        type: document.getElementById('d-type').value,
        description: document.getElementById('d-desc').value.trim(),
        source: 'laporan langsung', reportedBy: currentUser().name, date: todayStr(),
        status: document.getElementById('d-type').value === 'rusak' ? 'rusak' : 'menunggu'
    }, unit)));
    saveDB(db);
    closeModal();
    toast('Catatan barang rusak/MT disimpan.', 'warning');
    renderPage('damages');
}

// ======================================================================
// HALAMAN: BARANG HILANG (tanpa approval Manajemen)
// ======================================================================
// [Barang Hilang › Tabel & Detail] Status barang hilang
const LOST_STATUS = { dicari: ['Sedang Dicari', 'badge-warning'], ditemukan: ['Ditemukan', 'badge-success'], writeoff: ['Benar-benar Hilang', 'badge-danger'] };
// [Barang Hilang › Tabel & Detail] Badge status
const lostStatusBadge = s => { const [label, cls] = LOST_STATUS[s] || ['-', 'badge-muted']; return `<span class="badge ${cls}">${label}</span>`; };
// [Barang Hilang › Card] Tanggal dan status, nama barang + jumlah, sumber + ID barang, lalu kronologi dan tombol Detail
function lostCard(l) {
    return rcCard({
        date: fmtDate(l.date), code: l.code || '-', badges: lostStatusBadge(l.status),
        title: escapeHtml(l.itemName), titleRight: recordQtyLabel(l), titleSub: l.status === 'ditemukan' && !l.unitNo ? `Ditemukan ${l.qty}` : '',
        left: sourceLabel(l), right: escapeHtml(l.itemId), extra: recordUnitHtml(l),
        note: `<strong>Kronologi:</strong> ${escapeHtml(l.description || '-')}`,
        foot: { icon: 'eye', label: 'Detail', onclick: `showLostDetail('${l.id}')` }
    });
}

// [Barang Hilang] Header, filter, dan kartu laporan
function renderLostPage() {
    if (!hasRole(...ROLE_ADM)) return `<p class="text-muted">Anda tidak memiliki akses ke halaman ini.</p>`;
    const db = getDB(), F = filterState('lost');
    const rows = db.lost
        .filter(l => dateMatches(F, l.date) && (!F.st || l.status === F.st)
            && queryMatches(F.q, [l.code, l.itemName, l.itemId, l.unitNo, l.description, l.lastLocation, l.reportedBy]))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    return `<div class="page-header">
        <p>Identifikasi dan catat barang yang hilang dari gudang.</p>
        <button class="btn btn-primary" onclick="openLostForm()"><i data-lucide="plus"></i>Laporkan Barang Hilang</button>
    </div>
    ${filterBar('lost', { placeholder: 'Cari ID Form / barang / kronologi', years: yearOptions(db.lost.map(l => l.date)),
        extra: filterSelect('lost', 'st', Object.entries(LOST_STATUS).map(([k, v]) => [k, v[0]]), 'Semua status') })}
    ${rcList(rows.map(lostCard), 'Tidak ada laporan barang hilang.')}`;
}
// [Barang Hilang › Detail] Data lengkap, foto, dan ubah status
function showLostDetail(id) {
    const l = getDB().lost.find(x => x.id === id);
    if (!l) return;
    const action = (status, label, cls, handler) => l.status === status ? '' : `<button class="btn ${cls}" onclick="${handler || `updateLostStatus('${id}','${status}')`}">${label}</button>`;
    openModal('Detail Barang Hilang ' + (l.code || ''), `<div class="detail-grid">
        <div><label>ID Form</label><b>${escapeHtml(l.code || '-')}</b></div><div><label>Tanggal</label>${fmtDate(l.date)}</div>
        <div><label>Barang</label>${escapeHtml(l.itemName)} (${escapeHtml(l.itemId)})</div><div><label>${l.unitNo ? 'Unit' : 'Jumlah'}</label>${l.unitNo ? escapeHtml(l.unitNo) : l.qty}</div>
        <div><label>Sumber</label>${sourceLabel(l)}</div><div><label>Pelapor</label>${escapeHtml(l.reportedBy || '-')}</div>
        <div><label>Status</label>${lostStatusBadge(l.status)}</div></div>
        ${l.unitNo ? `<p><label>Detail unit</label>${recordUnitHtml(l)}</p>` : ''}
        <p><label>Kronologi</label>${escapeHtml(l.description || '-')}</p>
        ${l.lastLocation ? `<p><label>Lokasi terakhir</label>${escapeHtml(l.lastLocation)}</p>` : ''}
        <p><label>Foto</label>${l.photo ? thumbHtml(l.photo) : 'Tidak ada foto.'}</p>
        ${l.status === 'ditemukan' ? '' : `<div class="modal-actions-stack">${action('dicari', 'Sedang Dicari', 'btn-secondary')}
            ${action('ditemukan', 'Ditemukan', 'btn-success', l.unitNo ? `markLostUnitFound('${id}')` : `openFoundQtyModal('${id}')`)}${action('writeoff', 'Benar-benar Hilang', 'btn-danger')}</div>`}`);
}

// [Barang Hilang › Form] Form lapor barang hilang langsung
function openLostForm() {
    const search = itemSearchHtml('l-item', { items: () => getDB().items, onPick: () => refreshReportUnits('l', 'l-item', 'l-qty') });
    openModal('Laporkan Barang Hilang', `
        <form id="lost-form" onsubmit="submitLostForm(event)">
            <div class="form-group"><label>Barang</label>${search}</div>
            <div class="form-row">
                <div class="form-group"><label>Jumlah</label><input type="number" id="l-qty" min="1" value="1" oninput="refreshReportUnits('l','l-item','l-qty')" required></div>
                <div class="form-group"><label>Lokasi Terakhir Terlihat</label><input type="text" id="l-location"></div>
            </div>
            ${reportUnitBoxHtml('l')}
            <div class="form-group"><label>Keterangan Identifikasi</label><textarea id="l-desc" placeholder="ciri-ciri barang, dugaan penyebab hilang, dsb." required></textarea></div>
            <button type="submit" class="btn btn-primary btn-block">Simpan Laporan</button>
        </form>
    `);
    reportUnitPick.l = { nos: [] };
    refreshReportUnits('l', 'l-item', 'l-qty');
}

// [Barang Hilang › Form] Simpan laporan dan pindahkan jumlah dari stok
function submitLostForm(e) {
    e.preventDefault();
    const db = getDB();
    const item = db.items.find(i => i.id === document.getElementById('l-item').value);
    if (!item) { toast('Pilih barang dari hasil pencarian.', 'danger'); return; }
    const qty = Number(document.getElementById('l-qty').value);
    const pick = reportUnitSelection('l', db, item, qty);
    if (!pick.ok) { toast(pick.msg, 'danger'); return; }
    if (item && item.stock >= qty) item.stock -= qty;
    db.lost.push(...reportUnitRecords(item, qty, pick.nos, unit => Object.assign({
        id: uid('lost'), itemId: item.id, itemName: item.name,
        lastLocation: document.getElementById('l-location').value.trim(),
        description: document.getElementById('l-desc').value.trim(),
        reportedBy: currentUser().name, date: todayStr(), status: 'dicari'
    }, unit)));
    saveDB(db);
    closeModal();
    toast('Laporan barang hilang disimpan.', 'warning');
    renderPage('lost');
}

// [Barang Hilang › Detail] Ubah status (dicari, ditemukan, benar-benar hilang)
function updateLostStatus(id, status) {
    if (status === 'ditemukan') { openFoundQtyModal(id); return; }
    const db = getDB();
    const l = db.lost.find(x => x.id === id);
    l.status = status;
    saveDB(db);
    closeModal();
    toast('Status barang hilang diperbarui.');
    renderPage('lost');
}

// [Barang Hilang › Detail › Ditemukan] Catatan per unit: unit ditemukan, kembali ke stok
function markLostUnitFound(id) {
    const db = getDB(), l = db.lost.find(x => x.id === id);
    if (!l) return;
    const item = db.items.find(i => i.id === l.itemId);
    if (item) item.stock += l.qty;
    l.status = 'ditemukan';
    saveDB(db);
    closeModal();
    toast('Unit ditemukan & stok diperbarui.');
    renderPage('lost');
}

// [Barang Hilang › Detail › Ditemukan] Isi jumlah yang ditemukan (bisa sebagian)
function openFoundQtyModal(id) {
    const db = getDB();
    const l = db.lost.find(x => x.id === id);
    if (!l) return;
    if (l.unitNo) { markLostUnitFound(id); return; }
    openModal(`Barang Ditemukan: ${escapeHtml(l.itemName)}`, `
        <form id="found-qty-form" onsubmit="submitFoundQty(event, '${id}')">
            <p class="text-muted" style="margin-bottom:12px;">Total yang dilaporkan hilang: <strong>${l.qty}</strong>. Masukkan berapa yang berhasil ditemukan.</p>
            <div class="form-group">
                <label>Jumlah Ditemukan</label>
                <input type="number" id="found-qty-input" min="1" max="${l.qty}" value="${l.qty}" oninput="toggleFoundRemainderField(${l.qty})" required>
            </div>
            <div class="form-group" id="found-remainder-field">
                <label>Status Sisa yang Belum Ditemukan</label>
                <select id="found-remainder-status">
                    <option value="dicari">Masih Dicari</option>
                    <option value="writeoff">Benar-benar Hilang</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Konfirmasi Ditemukan</button>
        </form>
    `);
    toggleFoundRemainderField(l.qty);
}

// [Barang Hilang › Detail › Ditemukan] Status sisa tampil bila belum semua ditemukan
function toggleFoundRemainderField(totalQty) {
    const input = document.getElementById('found-qty-input');
    const field = document.getElementById('found-remainder-field');
    if (!input || !field) return;
    const found = Number(input.value) || 0;
    field.classList.toggle('hidden', found >= totalQty);
}

// [Barang Hilang › Detail › Ditemukan] Kembalikan yang ditemukan ke stok, sisa sesuai pilihan
function submitFoundQty(e, id) {
    e.preventDefault();
    const db = getDB();
    const l = db.lost.find(x => x.id === id);
    if (!l) return;
    let qtyFound = Number(document.getElementById('found-qty-input').value) || 0;
    qtyFound = Math.max(0, Math.min(qtyFound, l.qty));
    if (qtyFound <= 0) { closeModal(); return; }
    const item = db.items.find(i => i.id === l.itemId);
    if (item) item.stock += qtyFound;
    const qtyRemaining = l.qty - qtyFound;
    if (qtyRemaining > 0) {
        const remainderStatus = document.getElementById('found-remainder-status').value;
        l.qty = qtyRemaining;
        l.status = remainderStatus;
        db.lost.push({
            id: uid('lost'), itemId: l.itemId, itemName: l.itemName, qty: qtyFound,
            lastLocation: l.lastLocation, description: l.description,
            reportedBy: l.reportedBy, date: todayStr(), status: 'ditemukan'
        });
    } else {
        l.status = 'ditemukan';
    }
    saveDB(db);
    closeModal();
    toast('Barang ditemukan & stok diperbarui.');
    renderPage('lost');
}

// ======================================================================
// HALAMAN: ATK / BARANG HABIS PAKAI
// ======================================================================
// [ATK] Tingkat dan status pemakaian ATK
const ATK_LEVELS = {
    separuh:            { label: 'Separuh',            st: 'tersedia', badge: 'badge-info' },
    setengah_pemakaian: { label: 'Setengah Pemakaian', st: 'tersedia', badge: 'badge-warning' },
    habis_pakai:        { label: 'Habis',              st: 'habis',    badge: 'badge-danger' },
    hilang:             { label: 'Hilang',             st: 'hilang',   badge: 'badge-danger' }
};
const ATK_STATUS = { tersedia: 'Tersedia', habis: 'Habis', hilang: 'Hilang' };
// [ATK › Filter] Status yang masih bisa dipilih di form (Hilang tidak dipakai lagi; catatan lama tetap tampil)
const ATK_STATUS_FILTER = [['tersedia', 'Setengah Pemakaian'], ['habis', 'Habis']];
// [ATK] Tab aktif
let atkTab = 'catatan';
// [ATK › Form] Foto bukti yang belum disimpan
let pendingConsumablePhotoData = null;
// [ATK, Riwayat Aktivitas] Data tingkat/status sebuah catatan ATK
const atkLevelOf = r => ATK_LEVELS[r.level] || { label: '-', st: 'tersedia', badge: 'badge-muted' };

// [ATK] Ganti tab
function setAtkTab(tab) { atkTab = tab; renderPage('consumables'); }
// [ATK › Tabel] Badge status ATK
function atkBadge(c) {
    const a = atkLevelOf(c);
    return `<span class="badge ${a.st === 'tersedia' ? 'badge-success' : 'badge-danger'}">${ATK_STATUS[a.st]}</span>`
        + (a.st === 'tersedia' ? ` <span class="badge ${a.badge}">${a.label}</span>` : '');
}
// [ATK › Tabel] Catatan sesuai filter
function filteredAtkRecords() {
    const F = filterState('atk');
    return getDB().consumables.filter(c => dateMatches(F, c.date) && (!F.st || atkLevelOf(c).st === F.st)
        && queryMatches(F.q, [c.code, c.itemName, c.itemId, c.unitNo, c.reportedBy, c.reason, c.note]))
        .sort((a, b) => (b.date + (b.code || '')).localeCompare(a.date + (a.code || '')));
}
// [ATK › Card] Satu catatan pemakaian: tanggal dan status, nama barang + jumlah, sumber + ID barang, kronologi, tombol Detail
function atkCard(c) {
    const state = c.status === 'menunggu' ? ' <span class="badge badge-warning">Menunggu ACC Admin</span>' : c.status === 'ditolak' ? ' <span class="badge badge-danger">Ditolak</span>' : '';
    return rcCard({
        date: fmtDate(c.date), code: c.code || '-', badges: atkBadge(c) + state,
        title: escapeHtml(c.itemName), titleRight: recordQtyLabel(c),
        left: sourceLabel(c), right: escapeHtml(c.itemId), extra: recordUnitHtml(c),
        note: `<strong>Kronologi:</strong> ${escapeHtml(c.chronology || c.reason || c.note || '-')}`,
        foot: { icon: 'eye', label: 'Detail', onclick: `atkDetail('${c.id}')` }
    });
}
// [ATK › Riwayat › Card] Satu transaksi riwayat ATK
const atkLogCard = a => rcCard({
    date: fmtDate(a.ts), code: a.ref, badges: statusBadge(a.status),
    title: escapeHtml(a.title), left: escapeHtml(a.who || a.user), right: escapeHtml(a.action),
    note: a.note ? escapeHtml(a.note) : '',
    foot: { icon: 'eye', label: 'Detail', onclick: `atkDetailByRef('${escapeHtml(a.ref)}')` }
});

// [ATK] Header, filter, dan kartu catatan ATK
function renderConsumablesPage() {
    const db = getDB(), F = filterState('atk');
    const canReport = hasRole(...ROLE_ADM), isAdmin = hasRole('admin');
    const header = `<div class="page-header page-header-end">
            <button class="btn btn-primary" onclick="openConsumableForm()"><i data-lucide="plus"></i>Laporkan Pemakaian</button>
        </div>
        <div class="tabs">
            <button class="tab-btn ${atkTab === 'catatan' ? 'active' : ''}" onclick="setAtkTab('catatan')">Catatan Pemakaian</button>
            <button class="tab-btn ${atkTab === 'riwayat' ? 'active' : ''}" onclick="setAtkTab('riwayat')">Riwayat</button>
        </div>`;
    if (atkTab === 'riwayat') {
        const logs = db.activityLog.filter(a => a.coll === 'consumables' && dateMatches(F, a.date)
            && queryMatches(F.q, [a.ref, a.title, a.who, a.user, a.note])).sort((a, b) => b.ts.localeCompare(a.ts));
        return header + filterBar('atk', { placeholder: 'Cari ID / barang / pengguna', years: yearOptions(db.activityLog.map(a => a.date)) })
            + rcList(logs.map(atkLogCard), 'Belum ada riwayat transaksi.');
    }
    const rows = filteredAtkRecords();
    return header + filterBar('atk', { placeholder: 'Cari ID / barang / pelapor', years: yearOptions(db.consumables.map(c => c.date)),
            extra: filterSelect('atk', 'st', ATK_STATUS_FILTER, 'Semua status') })
        + rcList(rows.map(atkCard), 'Belum ada catatan pemakaian.');
}
// [ATK, Notifikasi] Buka detail catatan lewat ID form
function atkDetailByRef(ref) {
    const c = getDB().consumables.find(x => x.code === ref);
    if (c) atkDetail(c.id);
}
// [ATK › Detail] Data lengkap catatan ATK
function atkDetail(id) {
    const db = getDB(), c = db.consumables.find(x => x.id === id);
    if (!c) return;
    const logs = db.activityLog.filter(a => a.ref === c.code).sort((a, b) => a.ts.localeCompare(b.ts));
    openModal('Detail ATK ' + (c.code || ''), `<div class="detail-grid">
        <div><label>ID Transaksi</label><b>${escapeHtml(c.code || '-')}</b></div><div><label>Tanggal</label>${fmtDate(c.date)}</div>
        <div><label>Barang</label>${escapeHtml(c.itemName)} (${escapeHtml(c.itemId || '-')})</div><div><label>${c.unitNo ? 'Unit' : 'Jumlah'}</label>${c.unitNo ? escapeHtml(c.unitNo) : c.qty}</div>
        <div><label>Status</label>${atkBadge(c)}</div><div><label>Nama pengguna</label>${escapeHtml(c.reportedBy || '-')}</div>
        <div><label>Sumber</label>${c.source === 'pengembalian' ? 'Pengembalian pinjaman' : 'Laporan langsung'}</div>
        ${c.stockBefore !== undefined ? `<div><label>Stok sebelum → sesudah</label>${c.stockBefore} → ${c.stockAfter}</div>` : ''}</div>
        ${c.unitNo ? `<p><label>Detail unit</label>${recordUnitHtml(c)}</p>` : ''}
        <p><label>Alasan penggunaan</label>${escapeHtml(c.reason || '-')}</p>
        ${c.chronology ? `<p><label>Kronologi kehilangan</label>${escapeHtml(c.chronology)}${c.lastLocation ? '<br>Lokasi terakhir: ' + escapeHtml(c.lastLocation) : ''}</p>` : ''}
        <p><label>Catatan tambahan</label>${escapeHtml(c.note || '-')}</p>
        ${c.photo ? `<p><label>Foto</label>${thumbHtml(c.photo)}</p>` : ''}
        <h4>Riwayat</h4><ul class="rv-log">${logs.map(a => `<li>${fmtDateTime(a.ts)} · ${escapeHtml(a.action)} · ${escapeHtml(a.user)}</li>`).join('') || '<li>-</li>'}</ul>
        ${hasRole('admin') && c.status === 'menunggu' ? `<div class="modal-actions-row"><button class="btn btn-success" onclick="updateConsumableStatus('${c.id}','disetujui'); closeModal()">Setujui</button>
            <button class="btn btn-danger" onclick="updateConsumableStatus('${c.id}','ditolak'); closeModal()">Tolak</button></div>` : ''}`);
}
// [ATK › Form] Form catat pemakaian ATK
function openConsumableForm() {
    if (!hasRole(...ROLE_ADM)) { toast('Hanya Admin atau Manajemen yang dapat mencatat pemakaian ATK.', 'danger'); return; }
    const items = getDB().items.filter(i => i.isConsumable);
    pendingConsumablePhotoData = null;
    if (!items.length) { toast('Belum ada barang yang ditandai sebagai Barang Habis Pakai/ATK di Data Barang.', 'warning'); return; }
    const search = itemSearchHtml('c-item', { items: () => getDB().items.filter(i => i.isConsumable), onPick: () => { atkStockInfo(); refreshReportUnits('c', 'c-item', 'c-qty'); } });
    openModal('Laporkan Pemakaian ATK', `<form id="consumable-form" onsubmit="submitConsumableForm(event)">
        <div class="form-group"><label>Barang</label>${search}<small id="c-stock-info" class="text-muted"></small></div>
        <div class="form-row">
            <div class="form-group"><label>Jumlah</label><input type="number" id="c-qty" min="1" value="1" oninput="refreshReportUnits('c','c-item','c-qty')" required></div>
            <div class="form-group"><label>Status / Kondisi</label><select id="c-level" onchange="toggleConsumablePhoto()" required>
                <option value="habis_pakai">Habis</option><option value="setengah_pemakaian">Setengah Pemakaian</option></select></div></div>
        ${reportUnitBoxHtml('c')}
        <div class="form-group"><label id="c-reason-label">Alasan penggunaan</label><input type="text" id="c-reason" placeholder="Contoh: dipakai untuk packing event"></div>
        <div class="form-group"><label id="c-photo-label">Foto Bukti (opsional)</label>
            <div class="upload-options">
                <div class="upload-box" onclick="document.getElementById('c-photo-file').click()"><i data-lucide="upload"></i><div>Unggah dari galeri</div></div>
                <div class="upload-box" onclick="openCameraCapture(setAtkPhoto,'Ambil Foto Bukti')"><i data-lucide="camera"></i><div>Ambil foto langsung</div></div></div>
            <input type="file" id="c-photo-file" accept="image/png,image/jpeg,image/webp" class="hidden" onchange="previewConsumablePhoto(event)">
            <img id="c-photo-preview" class="upload-preview hidden"></div>
        <button type="submit" class="btn btn-primary btn-block">Simpan Laporan</button></form>`);
    atkStockInfo();
    toggleConsumablePhoto();
    reportUnitPick.c = { nos: [] };
    refreshReportUnits('c', 'c-item', 'c-qty');
}
// [Semua form] Ambil isi input sesuai id (sudah di-trim)
const fieldValue = id => (document.getElementById(id) || { value: '' }).value.trim();
// [ATK › Form] Info stok saat ini
function atkStockInfo() {
    const item = getDB().items.find(i => i.id === fieldValue('c-item')), el = document.getElementById('c-stock-info');
    if (el) el.textContent = item ? 'Stok saat ini: ' + item.stock + ' ' + (item.unit || '') : '';
}

// [ATK › Form] Alasan dan foto bukti tampil sesuai status
function toggleConsumablePhoto() {
    const level = fieldValue('c-level'), st = (ATK_LEVELS[level] || {}).st, needsReason = st && st !== 'tersedia';
    const setHtml = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
    setHtml('c-photo-label', level === 'habis_pakai' ? 'Foto Bukti <span class="text-danger">(wajib untuk Habis)</span>' : 'Foto Bukti (opsional)');
    setHtml('c-reason-label', needsReason ? 'Alasan penggunaan <span class="text-danger">(wajib)</span>' : 'Alasan penggunaan (opsional)');
}

// [ATK › Form › Foto] Kecilkan foto agar hemat penyimpanan
function shrinkImage(dataUrl, callback) {
    const img = new Image();
    img.onload = () => {
        const ratio = Math.min(1, 1280 / Math.max(img.width, img.height)), canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => callback(dataUrl);
    img.src = dataUrl;
}
// [ATK › Form › Foto] Simpan foto bukti
function setAtkPhoto(dataUrl) {
    shrinkImage(dataUrl, d => {
        pendingConsumablePhotoData = d;
        const img = document.getElementById('c-photo-preview');
        if (img) { img.src = d; img.classList.remove('hidden'); }
    });
}
// [ATK › Form › Foto] Pratinjau foto dari galeri
function previewConsumablePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { toast('Format foto harus PNG, JPG, atau WEBP.', 'danger'); e.target.value = ''; return; }
    if (file.size > 8 * 1024 * 1024) { toast('Ukuran foto maksimal 8 MB.', 'danger'); e.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = ev => setAtkPhoto(ev.target.result);
    reader.readAsDataURL(file);
}
// [ATK › Form] Simpan catatan ATK (stok berkurang bila perlu)
function submitConsumableForm(e) {
    e.preventDefault();
    if (!hasRole(...ROLE_ADM)) { toast('Hanya Admin atau Manajemen yang dapat mencatat pemakaian ATK.', 'danger'); return; }
    const db = getDB(), item = db.items.find(i => i.id === fieldValue('c-item'));
    if (!item || !item.isConsumable) { toast('Pilih barang habis pakai dari hasil pencarian.', 'danger'); return; }
    const level = fieldValue('c-level'), a = ATK_LEVELS[level], qty = Number(fieldValue('c-qty'));
    const reason = fieldValue('c-reason'), chronology = '';
    if (!a || !(qty >= 1) || Math.floor(qty) !== qty) { toast('Jumlah harus bilangan bulat minimal 1.', 'danger'); return; }
    const reducesStock = a.st !== 'tersedia';
    if (reducesStock && reason.length < 5) { toast('Alasan penggunaan wajib diisi (minimal 5 karakter).', 'danger'); return; }
    if (level === 'habis_pakai' && !pendingConsumablePhotoData) { toast('Foto bukti wajib untuk status Habis.', 'danger'); return; }
    if (reducesStock && qty > item.stock) { toast('Jumlah melebihi stok tercatat (' + item.stock + ').', 'danger'); return; }
    const pick = reportUnitSelection('c', db, item, qty);
    if (!pick.ok) { toast(pick.msg, 'danger'); return; }
    const before = item.stock;
    if (reducesStock) item.stock -= qty;
    // Satu catatan per unit; stok sebelum/sesudah dihitung bertahap per unit (berkurang 1 tiap catatan bila status mengurangi stok)
    let running = before;
    db.consumables.push(...reportUnitRecords(item, qty, pick.nos, unit => {
        const step = reducesStock ? unit.qty : 0, rec = Object.assign({
            id: uid('cons'), itemId: item.id, itemName: item.name, level, status: 'tercatat',
            photo: pendingConsumablePhotoData || '', reason, note: '',
            source: 'laporan langsung', reportedBy: currentUser().name, date: todayStr(), stockBefore: running, stockAfter: running - step
        }, unit);
        running -= step;
        return rec;
    }));
    if (!saveDB(db)) return;
    closeModal();
    pendingConsumablePhotoData = null;
    toast(reducesStock ? 'Tercatat. Stok ' + item.name + ' berkurang ' + qty + '.' : 'Laporan pemakaian tercatat.', reducesStock ? 'warning' : 'success');
    renderPage('consumables');
    renderSidebar();
}

// [ATK › Detail] Admin mengubah status
function updateConsumableStatus(id, status) {
    if (!requireRole(['admin'], 'Admin')) return;
    const db = getDB(), c = db.consumables.find(x => x.id === id);
    if (!c || c.status !== 'menunggu') return;
    if (status === 'disetujui') {
        const item = db.items.find(i => i.id === c.itemId);
        if (item && item.stock >= c.qty) { c.stockBefore = item.stock; item.stock -= c.qty; c.stockAfter = item.stock; }
    }
    c.status = status;
    saveDB(db);
    toast(status === 'disetujui' ? 'Disetujui, stok diperbarui.' : 'Laporan ditolak.', status === 'disetujui' ? 'success' : 'warning');
    renderPage('consumables');
}

// ======================================================================
// HALAMAN: PENGGUNA (Manajemen)
// ======================================================================
// [Pengguna › Card] Satu akun: username, nama, peran, dan tombol Edit / Hapus
function userCard(u) {
    const isDefault = DEFAULT_ACCOUNTS.some(d => d.id === u.id);
    return rcCard({
        code: '@' + u.username, badges: roleBadge(u.role),
        title: `${escapeHtml(u.name)} ${isDefault ? '<span class="badge badge-muted">Bawaan</span>' : ''}`,
        actions: `<button class="btn btn-sm" onclick="openUserForm('${u.id}')"><i data-lucide="pencil"></i>Edit</button>
            ${u.id !== currentUser().id && !isDefault ? `<button class="btn btn-sm btn-danger" onclick="deleteUser('${u.id}')"><i data-lucide="trash-2"></i>Hapus</button>` : ''}`
    });
}

// [Pengguna] Daftar kartu dan tombol kelola user
function renderUsersPage() {
    if (!hasRole('manajemen')) return `<p class="text-muted">Anda tidak memiliki akses ke halaman ini.</p>`;
    const db = getDB();
    return `
    <div class="page-header">
        <p>Kelola akun pengguna sistem (staff, admin, manajemen).</p>
        <button class="btn btn-primary" onclick="openUserForm()"><i data-lucide="plus"></i>Tambah User</button>
    </div>
    ${rcList(db.users.map(userCard), 'Belum ada pengguna.')}`;
}

// [Pengguna › Card] Badge peran
function roleBadge(role) {
    if (role === 'manajemen') return '<span class="badge badge-purple">Manajemen</span>';
    if (role === 'admin') return '<span class="badge badge-info">Admin</span>';
    return '<span class="badge badge-muted">Staff</span>';
}

// [Pengguna › Form] Form tambah atau edit user
function openUserForm(userId) {
    const db = getDB();
    const u = userId ? db.users.find(x => x.id === userId) : null;
    openModal(u ? 'Edit User' : 'Tambah User', `
        <form id="user-form" onsubmit="submitUserForm(event, '${userId || ''}')">
            <div class="form-group"><label>Nama Lengkap</label><input type="text" id="u-name" value="${u ? escapeHtml(u.name) : ''}" required></div>
            <div class="form-group"><label>Username</label><input type="text" id="u-username" value="${u ? escapeHtml(u.username) : ''}" required></div>
            <div class="form-group"><label>Password ${u ? '(kosongkan jika tidak diubah)' : ''}</label><input type="text" id="u-password" ${u ? '' : 'required'}></div>
            <div class="form-group"><label>Role</label>
                <select id="u-role" required>
                    <option value="staff" ${u && u.role === 'staff' ? 'selected' : ''}>Staff</option>
                    <option value="admin" ${u && u.role === 'admin' ? 'selected' : ''}>Admin</option>
                    <option value="manajemen" ${u && u.role === 'manajemen' ? 'selected' : ''}>Manajemen</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Simpan</button>
        </form>
    `);
}

// [Pengguna › Form] Simpan user
function submitUserForm(e, userId) {
    e.preventDefault();
    const db = getDB();
    const username = document.getElementById('u-username').value.trim();
    const dupe = db.users.find(u => u.username === username && u.id !== userId);
    if (dupe) { toast('Username sudah digunakan.', 'danger'); return; }
    const pass = document.getElementById('u-password').value;
    if (userId) {
        const idx = db.users.findIndex(u => u.id === userId);
        db.users[idx].name = document.getElementById('u-name').value.trim();
        db.users[idx].username = username;
        db.users[idx].role = document.getElementById('u-role').value;
        if (pass) db.users[idx].password = pass;
        toast('User berhasil diperbarui.');
    } else {
        db.users.push({
            id: uid('u'), name: document.getElementById('u-name').value.trim(),
            username, password: pass, role: document.getElementById('u-role').value
        });
        toast('User baru berhasil ditambahkan.');
    }
    saveDB(db);
    closeModal();
    renderPage('users');
}

// [Pengguna › Tabel] Hapus user (akun bawaan tidak bisa dihapus)
function deleteUser(userId) {
    if (DEFAULT_ACCOUNTS.some(u => u.id === userId)) {
        toast('Akun bawaan ini tidak bisa dihapus, supaya selalu bisa login di device manapun.', 'warning');
        return;
    }
    if (!confirm('Hapus user ini?')) return;
    const db = getDB();
    db.users = db.users.filter(u => u.id !== userId);
    saveDB(db);
    renderPage('users');
    toast('User dihapus.', 'warning');
}

// ======================================================================
// KAMERA: foto langsung dengan watermark waktu dan lokasi
// ======================================================================
// [Pembelian Barang › Foto Invoice; Pengajuan Pembelian › Lampiran; Pengembalian › Foto Kendala; ATK › Foto] Nama lokasi dari koordinat (nonaktif = hanya koordinat)
const ENABLE_REVERSE_GEOCODE = true;

// [Kamera] State kamera: stream, kamera depan/belakang, callback, hasil, lokasi
let cameraStreamObj = null;
let cameraFacingMode = 'environment';
let cameraHasMultipleDevices = false;
let cameraOnCaptureCallback = null;
let cameraCapturedDataUrl = null;
let cameraGeo = { lat: null, lng: null, accuracy: null, address: null, status: 'Mendeteksi lokasi...' };

// [Kamera] Buka modal kamera
async function openCameraCapture(onCaptureCallback, title) {
    cameraOnCaptureCallback = onCaptureCallback;
    cameraCapturedDataUrl = null;
    cameraGeo = { lat: null, lng: null, accuracy: null, address: null, status: 'Mendeteksi lokasi...' };
    document.getElementById('camera-modal-title').textContent = title || 'Ambil Foto';
    document.getElementById('camera-modal').classList.remove('hidden');
    document.getElementById('camera-captured-preview').classList.add('hidden');
    document.getElementById('camera-live-wrap').classList.remove('hidden');
    document.getElementById('camera-controls-captured').classList.add('hidden');
    document.getElementById('camera-controls-live').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();

    await detectCameraDeviceCount();
    await startCameraStream();
    fetchGeoLocationForCamera();
}

// [Kamera] Hitung kamera (tombol ganti kamera)
async function detectCameraDeviceCount() {
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        cameraHasMultipleDevices = devices.filter(d => d.kind === 'videoinput').length > 1;
    } catch (err) {
        cameraHasMultipleDevices = true;
    }
    document.getElementById('camera-switch-btn').classList.toggle('hidden', !cameraHasMultipleDevices);
}

// [Kamera] Nyalakan kamera
async function startCameraStream() {
    stopCameraStreamTracks();
    try {
        cameraStreamObj = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: cameraFacingMode } },
            audio: false
        });
        const video = document.getElementById('camera-video');
        video.srcObject = cameraStreamObj;
        await video.play();
    } catch (err) {
        toast('Tidak bisa mengakses kamera. Pastikan izin kamera diaktifkan dan situs diakses via HTTPS.', 'danger');
        closeCameraCapture();
    }
}

// [Kamera] Matikan kamera
function stopCameraStreamTracks() {
    if (cameraStreamObj) {
        cameraStreamObj.getTracks().forEach(t => t.stop());
        cameraStreamObj = null;
    }
}

// [Kamera] Ganti kamera depan/belakang
function switchCamera() {
    cameraFacingMode = cameraFacingMode === 'environment' ? 'user' : 'environment';
    startCameraStream();
}

// [Kamera] Ambil lokasi untuk watermark
function fetchGeoLocationForCamera() {
    const statusEl = document.getElementById('camera-geo-status');
    if (!navigator.geolocation) {
        cameraGeo.status = 'Perangkat tidak mendukung GPS.';
        if (statusEl) statusEl.textContent = cameraGeo.status;
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            cameraGeo.lat = pos.coords.latitude;
            cameraGeo.lng = pos.coords.longitude;
            cameraGeo.accuracy = pos.coords.accuracy;
            cameraGeo.status = `Lat ${cameraGeo.lat.toFixed(6)}, Long ${cameraGeo.lng.toFixed(6)}`;
            if (statusEl) statusEl.textContent = cameraGeo.status;
            if (ENABLE_REVERSE_GEOCODE) reverseGeocodeForCamera(cameraGeo.lat, cameraGeo.lng);
        },
        (err) => {
            cameraGeo.status = 'Lokasi tidak tersedia (izin ditolak/GPS mati).';
            if (statusEl) statusEl.textContent = cameraGeo.status;
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}

// [Kamera] Koordinat menjadi nama lokasi
async function reverseGeocodeForCamera(lat, lng) {
    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16`);
        const data = await res.json();
        if (data && data.display_name) {
            cameraGeo.address = data.display_name;
            const statusEl = document.getElementById('camera-geo-status');
            if (statusEl) statusEl.textContent = cameraGeo.address;
        }
    } catch (err) {

    }
}

// [Kamera] Ambil foto
function captureCameraPhoto() {
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    drawCameraWatermark(ctx, canvas.width, canvas.height);
    cameraCapturedDataUrl = canvas.toDataURL('image/jpeg', 0.9);

    document.getElementById('camera-captured-preview').src = cameraCapturedDataUrl;
    document.getElementById('camera-captured-preview').classList.remove('hidden');
    document.getElementById('camera-live-wrap').classList.add('hidden');
    document.getElementById('camera-controls-live').classList.add('hidden');
    document.getElementById('camera-controls-captured').classList.remove('hidden');
}

// [Kamera] Gambar watermark tanggal, waktu, lokasi
function drawCameraWatermark(ctx, w, h) {
    const now = new Date();
    const line1 = now.toLocaleString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const line2 = cameraGeo.address
        ? cameraGeo.address
        : (cameraGeo.lat ? `Lat ${cameraGeo.lat.toFixed(6)}, Long ${cameraGeo.lng.toFixed(6)}` : 'Lokasi tidak tersedia');

    const fontSize = Math.max(14, Math.round(w * 0.022));
    ctx.font = `${fontSize}px Arial`;
    const padding = fontSize * 0.6;
    const lineHeight = fontSize * 1.4;
    const boxHeight = lineHeight * 2 + padding * 2;

    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, h - boxHeight, w, boxHeight);

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'top';
    ctx.fillText(line1, padding, h - boxHeight + padding);
    ctx.fillText(line2, padding, h - boxHeight + padding + lineHeight);
}

// [Kamera] Ulangi foto
function retakeCameraPhoto() {
    cameraCapturedDataUrl = null;
    document.getElementById('camera-captured-preview').classList.add('hidden');
    document.getElementById('camera-live-wrap').classList.remove('hidden');
    document.getElementById('camera-controls-captured').classList.add('hidden');
    document.getElementById('camera-controls-live').classList.remove('hidden');
}

// [Kamera] Pakai foto (kirim ke callback pemanggil)
function useCapturedCameraPhoto() {
    if (!cameraCapturedDataUrl || !cameraOnCaptureCallback) return;
    cameraOnCaptureCallback(cameraCapturedDataUrl, {
        timestamp: new Date().toISOString(),
        lat: cameraGeo.lat, lng: cameraGeo.lng, address: cameraGeo.address
    });
    closeCameraCapture();
}

// [Kamera] Tutup kamera
function closeCameraCapture() {
    stopCameraStreamTracks();
    document.getElementById('camera-modal').classList.add('hidden');
    cameraOnCaptureCallback = null;
}

// [Kamera › Pengajuan Pembelian › Lampiran] Tambah foto kamera sebagai lampiran
function addCapturedPhotoToRequest(dataUrl) {
    if (pendingRequestAttachments.length >= ATTACHMENT_MAX_COUNT) {
        toast(`Maksimal ${ATTACHMENT_MAX_COUNT} lampiran per pengajuan.`, 'warning');
        return;
    }
    const approxSize = Math.round((dataUrl.length - dataUrl.indexOf(',') - 1) * 0.75);
    pendingRequestAttachments.push({
        id: uid('att'), name: `kamera-${Date.now()}.jpg`, type: 'image/jpeg', size: approxSize, dataUrl
    });
    renderRequestAttachmentPreview();
}

// ======================================================================
// ID FORM & PENCATATAN RIWAYAT AKTIVITAS
// ======================================================================
// [ID Form] Awalan semua ID form
const FORM_ID_BASE = 'FORM-SMI';
// [ID Form] Prefix ID form dan label tiap jenis catatan
const COLLECTIONS = {
    loans:       { prefix: `${FORM_ID_BASE}-PJM`, label: 'Peminjaman' },
    consumables: { prefix: `${FORM_ID_BASE}-ATK`, label: 'ATK / Habis Pakai' },
    lost:        { prefix: `${FORM_ID_BASE}-MRH`, label: 'Barang Hilang' },
    damages:     { prefix: `${FORM_ID_BASE}-MRH`, label: 'Barang Rusak / MT' },
    purchases:   { prefix: `${FORM_ID_BASE}-PBL`, pad: 3, label: 'Barang Masuk (Pembelian)' },
    requests:    { prefix: `${FORM_ID_BASE}-MNJ`, label: 'Pengajuan Pembelian' },
    itemChanges: { prefix: `${FORM_ID_BASE}-BRG`, label: 'Perubahan Data Barang' }
};
// [ID Form] Prefix ID pengembalian
const RETURN_CODE_PREFIX = `${FORM_ID_BASE}-PGB`;
// [ID Form] Status peminjaman yang sudah selesai (dikembalikan)
const FINAL_STATUS = /dikembalikan|selesai/;
// [ID Form] Tahun dari tanggal
const yearOf = d => String(d || new Date().toISOString()).slice(0, 4);

// [ID Form] ID berurutan per prefix dan tahun (tidak pernah direset)
function nextCode(db, prefix, year, pad = 4) {
    const key = prefix + '-' + year;
    db.counters[key] = (db.counters[key] || 0) + 1;
    return key + '-' + String(db.counters[key]).padStart(pad, '0');
}

// [ID Form] Tambah satu baris riwayat aktivitas
function addLog(db, entry) {
    Object.keys(entry).forEach(k => { if (entry[k] === undefined) delete entry[k]; });
    const log = Object.assign({
        id: nextCode(db, 'ACT', yearOf(entry.date)), ts: new Date().toISOString(),
        user: (currentUser() || {}).name || 'Sistem'
    }, entry);
    if (isNaN(new Date(log.ts))) log.ts = new Date().toISOString();
    db.activityLog.push(log);
    return log;
}

// [ID Form] Judul, status, catatan, dan daftar barang sebuah aktivitas (event = satu aktivitas)
function describeRecord(db, coll, r) {
    const isReturn = coll === 'loans' && /pengembalian|dikembalikan/.test(r.status || '');
    const label = isReturn ? 'Pengembalian' : COLLECTIONS[coll].label;
    const eventLoans = coll === 'loans' && r.eventId ? db.loans.filter(l => l.eventId === r.eventId) : null;
    let status = r.status || r.level || 'tercatat';
    let note = r.notes || r.note || r.description || r.reason || '';
    let title = label + ': ' + (r.itemName || '-') + (r.unitNo ? ' · Unit ' + r.unitNo : r.qty ? ' (' + r.qty + ')' : '');
    let items = [{ name: r.itemName || '-', qty: r.qty || 0 }];
    if (eventLoans) {
        items = eventLoans.map(l => ({ name: l.itemName, qty: l.qty }));
        title = `${label} Event: ${r.eventName} (${items.length} jenis, ${items.reduce((sum, i) => sum + i.qty, 0)} unit)`;
    }
    if (coll === 'consumables') {
        const a = atkLevelOf(r);
        status = ATK_STATUS[a.st] + (a.st === 'tersedia' ? ' · ' + a.label : '');
        title = 'ATK ' + ATK_STATUS[a.st] + ': ' + (r.itemName || '-') + (r.unitNo ? ' · Unit ' + r.unitNo : ' (' + r.qty + ')');
        note = [r.reason, r.chronology, r.note].filter(Boolean).join(' | ');
    }
    if (coll === 'itemChanges') {
        title = (r.type === 'delete' ? 'Pengajuan hapus barang: ' : 'Pengajuan edit barang: ') + r.itemName;
        note = r.type === 'delete' ? '' : 'Diubah: ' + (r.changedKeys || []).join(', ');
    }
    return {
        coll, title, status, note, event: r.eventName || '',
        who: r.borrower || r.reportedBy || r.requestedBy || '',
        items
    };
}

// [ID Form] Bandingkan DB lama dan baru: beri ID, catat riwayat (satu per event), buat notifikasi
function syncHistory(oldDb, db, silent) {
    const eventCodes = {}, eventLogs = {};
    db.loans.forEach(l => { if (l.eventId && l.eventCode) eventCodes[l.eventId] = l.eventCode; });
    Object.keys(COLLECTIONS).forEach(coll => {
        const oldById = {};
        ((oldDb && oldDb[coll]) || []).forEach(r => { oldById[r.id] = r; });
        (db[coll] || []).forEach(r => {
            const before = oldById[r.id];
            const date = r.borrowDate || r.date || todayStr();
            if (!r.code) r.code = nextCode(db, COLLECTIONS[coll].prefix, yearOf(date), COLLECTIONS[coll].pad);
            if (coll === 'loans' && r.eventId && !r.eventCode) {
                if (!eventCodes[r.eventId]) eventCodes[r.eventId] = nextCode(db, COLLECTIONS.loans.prefix, yearOf(date));
                r.eventCode = eventCodes[r.eventId];
            }
            if (coll === 'loans' && FINAL_STATUS.test(r.status || '') && !r.returnCode) r.returnCode = nextCode(db, RETURN_CODE_PREFIX, yearOf());
            const info = describeRecord(db, coll, r);
            const base = Object.assign({ ref: r.eventCode || r.code, recId: r.id, eventCode: r.eventCode || '', date: silent ? date : todayStr() }, info);
            const logOnce = entry => {
                if (!(coll === 'loans' && r.eventId)) return addLog(db, entry);
                const key = r.eventId + '|' + entry.action;
                return eventLogs[key] || (eventLogs[key] = addLog(db, entry));
            };
            if (!before) {
                const log = logOnce(Object.assign(base, {
                    action: 'dibuat', user: silent ? info.who : undefined, ts: silent ? new Date(date).toISOString() : undefined
                }));
                if (!silent) notifyCreated(db, coll, r, log);
            } else if (before.status !== r.status) {
                const log = logOnce(Object.assign(base, { action: 'status: ' + (before.status || '-') + ' → ' + r.status }));
                if (coll === 'loans') notifyLoanStatus(db, before, r, log);
                if (coll === 'itemChanges') notifyItemChangeDecision(db, r, log);
            }
        });
    });
    if (silent) return;
    const oldItems = {};
    ((oldDb && oldDb.items) || []).forEach(i => { oldItems[i.id] = i; });
    db.items.forEach(i => {
        const before = oldItems[i.id];
        if (before && before.stock > before.minStock && i.stock <= i.minStock) {
            addNotif(db, { title: 'Stok Menipis', text: 'Stok hampir habis: ' + i.name + ' (sisa ' + i.stock + ')', roles: ROLE_ADM, type: 'warning', key: 'low:' + i.id });
        }
    });
}

// [Semua aksi persetujuan] Tolak aksi bila peran tidak berwenang
function requireRole(roles, label) {
    if (hasRole(...roles)) return true;
    toast('Akses ditolak: hanya ' + label + ' yang berwenang.', 'danger');
    return false;
}

// ======================================================================
// NOTIFIKASI
// ======================================================================
// [Notifikasi] Tambah notifikasi (tanpa duplikat dalam 2 menit)
function addNotif(db, n) {
    if (n.key && db.notifications.some(x => x.key === n.key && Date.now() - new Date(x.ts) < 120000)) return;
    db.notifications.push(Object.assign({
        id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        ts: new Date().toISOString(), type: 'info', readBy: [], by: (currentUser() || {}).id || ''
    }, n));
}

// [Notifikasi] Notifikasi yang boleh dilihat user
function notifVisible(n, u) {
    if (!u || !n.roles.includes(u.role)) return false;
    return u.role !== 'staff' || !n.names || n.names.includes(u.name);
}
// [Notifikasi] Notifikasi saat record baru dibuat
function notifyCreated(db, coll, r, log) {
    const base = { ref: r.code, coll, recId: r.id, logId: log.id, eventCode: r.eventCode || '' };
    const push = n => addNotif(db, Object.assign(base, n));
    if (coll === 'loans') {
        push(r.eventName
            ? { key: 'new:' + r.eventCode, title: 'Pengajuan Event', text: 'Pengajuan peminjaman Event "' + r.eventName + '" (' + r.eventCode + ') oleh ' + r.borrower + ' menunggu persetujuan Admin.', roles: ROLE_ADM, type: 'info' }
            : { title: 'Pengajuan Peminjaman', text: r.borrower + ' mengajukan peminjaman ' + r.itemName + ' (' + r.qty + ') · ' + r.code, roles: ROLE_ADM, type: 'info' });
    }
    if (coll === 'lost') push({ title: 'Barang Hilang', text: 'Barang hilang: ' + r.itemName + ' (' + r.qty + '), pelapor ' + r.reportedBy + ' · ' + r.code, roles: ROLE_ADM, type: 'danger' });
    if (coll === 'damages') push({ title: 'Barang Rusak / MT', text: 'Barang rusak/MT: ' + r.itemName + ' (' + r.qty + ') · ' + r.code, roles: ROLE_ADM, type: 'warning' });
    if (coll === 'itemChanges') push({ title: 'Pengajuan Perubahan Barang', text: r.requestedBy + ' mengajukan ' + (r.type === 'delete' ? 'penghapusan' : 'perubahan') + ' barang ' + r.itemName + ' · ' + r.code, roles: ['manajemen'], type: 'info' });
    if (coll === 'requests') push({ title: 'Pengajuan Pembelian', text: 'Pengajuan pembelian ' + r.itemName + ' oleh ' + r.requestedBy + ' menunggu tindak lanjut · ' + r.code, roles: ROLE_ADM, type: 'info' });
    if (coll === 'consumables') {
        const a = atkLevelOf(r);
        if (a.st === 'habis') push({ title: 'ATK Habis Terpakai', text: r.itemName + ' (' + r.qty + ') habis terpakai, dicatat ' + r.reportedBy + '. Alasan: ' + (r.reason || r.note || '-'), roles: ROLE_ADM, type: 'warning' });
        if (a.st === 'hilang') push({ title: 'ATK Hilang', text: r.itemName + ' (' + r.qty + ') dilaporkan hilang oleh ' + r.reportedBy + ' · ' + r.code, roles: ROLE_ADM, type: 'danger' });
    }
}

// [Notifikasi] Hasil keputusan Manajemen atas perubahan barang
function notifyItemChangeDecision(db, r, log) {
    if (r.status === 'pending') return;
    const approved = r.status === 'disetujui';
    addNotif(db, {
        title: approved ? 'Perubahan Barang Disetujui' : 'Perubahan Barang Ditolak', roles: ROLE_ADM, type: approved ? 'success' : 'danger',
        text: 'Pengajuan ' + (r.type === 'delete' ? 'hapus' : 'edit') + ' barang ' + r.itemName + ' ' + r.status.toUpperCase() + ' oleh ' + (r.decidedBy || 'Manajemen') + '.',
        ref: r.code, coll: 'itemChanges', recId: r.id, logId: log.id
    });
}
// [Notifikasi] Notifikasi perubahan status peminjaman dan pengembalian
function notifyLoanStatus(db, before, r, log) {
    const st = r.status || '';
    const name = r.eventName ? 'Event "' + r.eventName + '"' : r.itemName;
    const id = r.eventCode || r.code;
    const names = [r.requestedBy, r.borrower, r.returnSubmittedBy].filter(Boolean);
    const base = { ref: r.code, coll: 'loans', recId: r.id, logId: log.id, eventCode: r.eventCode || '', key: 'st:' + id + ':' + st, names };
    const notify = (title, text, roles, type) => addNotif(db, Object.assign({}, base, { title, text, roles, type }));
    if (/pengembalian/.test(before.status || '') && st === 'dipinjam') notify('Pengembalian Ditolak', 'Pengajuan pengembalian ' + name + ' (' + id + ') ditolak, status kembali Sedang Dipinjam.', ROLE_ALL, 'danger');
    else if (st === 'dipinjam') notify('Peminjaman Disetujui', 'Peminjaman ' + name + ' (' + id + ') DISETUJUI Admin.', ROLE_ALL, 'success');
    else if (st === 'ditolak') notify('Peminjaman Ditolak', 'Peminjaman ' + name + ' (' + id + ') DITOLAK.', ROLE_ALL, 'danger');
    else if (st === 'menunggu_admin_pengembalian') notify('Pengajuan Pengembalian', 'Pengembalian ' + name + ' (' + id + ') menunggu pemeriksaan Admin.', ['admin'], 'info');
    else if (st === 'menunggu_manajemen_pengembalian') notify('Perlu Approval Manajemen', 'Pengembalian ' + name + ' (' + id + ') ada barang rusak/MT dan butuh approval Manajemen.', ['admin', 'manajemen'], 'warning');
    else if (FINAL_STATUS.test(st)) {
        const problem = (r.issues || []).some(k => k.type !== 'habis');
        notify(problem ? 'Pengembalian Selesai (Ada Kendala)' : 'Pengembalian Selesai',
            'Barang dikembalikan: ' + name + ' (' + (r.returnCode || id) + ')',
            ROLE_ALL, problem ? 'warning' : 'success');
    }
}

// [Notifikasi] Peringatan jatuh tempo peminjaman
function checkDue() {
    const db = getDB();
    let changed = false;
    db.loans.filter(l => l.status === 'dipinjam' && l.returnPlan && !l.dueNotified).forEach(l => {
        const days = (new Date(l.returnPlan) - new Date(todayStr())) / 864e5;
        if (days > 2) return;
        l.dueNotified = true; changed = true;
        addNotif(db, {
            title: days < 0 ? 'Terlambat' : 'Segera Jatuh Tempo',
            text: (days < 0 ? 'TERLAMBAT: ' : 'Segera jatuh tempo: ') + l.itemName + ' (' + l.code + ') - ' + fmtDate(l.returnPlan),
            roles: ROLE_ALL, names: [l.requestedBy, l.borrower].filter(Boolean), type: 'warning', ref: l.code, coll: 'loans', recId: l.id, by: ''
        });
    });
    if (changed) persistDB(db);
}
// [Notifikasi] Notifikasi milik user
const myNotifs = () => {
    const u = currentUser();
    return u ? getDB().notifications.filter(n => notifVisible(n, u)).sort((a, b) => b.ts.localeCompare(a.ts)) : [];
};
// [Notifikasi › Lonceng & Sidebar] Jumlah notifikasi belum dibaca
function unreadCount() {
    const u = currentUser();
    return u ? myNotifs().filter(n => !n.readBy.includes(u.id)).length : 0;
}
// [Notifikasi › Lonceng] Perbarui badge lonceng
function refreshBell() {
    const badge = document.getElementById('bell-badge');
    if (!badge || !currentUser()) return;
    const c = unreadCount();
    badge.textContent = c > 99 ? '99+' : c;
    badge.style.display = c ? 'flex' : 'none';
}
// [Notifikasi] Tandai dibaca
function markRead(ids) {
    const db = getDB(), u = currentUser();
    db.notifications.forEach(n => { if (ids.includes(n.id) && !n.readBy.includes(u.id)) n.readBy.push(u.id); });
    persistDB(db);
    refreshBell();
    renderSidebar();
}
// [Notifikasi] Ikon sesuai jenis notifikasi
const notifIcon = t => ({ danger: 'x-circle', warning: 'alert-triangle', success: 'check-circle' }[t] || 'info');
const notifBadgeClass = t => ({ danger: 'badge-danger', warning: 'badge-warning', success: 'badge-success' }[t] || 'badge-info');
// [Notifikasi › Panel Lonceng & Halaman Notifikasi] Satu item notifikasi
function notifItemHtml(n, u) {
    return `<div class="np-item ${n.readBy.includes(u.id) ? '' : 'unread'} np-${n.type}" onclick="openNotif('${n.id}')">
        <b>${escapeHtml(n.title || 'Notifikasi')}</b>${n.ref ? ` <span class="badge badge-muted">${escapeHtml(n.ref)}</span>` : ''}
        <div>${escapeHtml(n.text)}</div><small>${fmtDateTime(n.ts)}</small></div>`;
}
// [Notifikasi › Panel Lonceng] Buka/tutup panel
function toggleNotifPanel() {
    const panel = document.getElementById('notif-panel');
    panel.classList.toggle('hidden');
    if (panel.classList.contains('hidden')) return;
    const u = currentUser(), list = myNotifs().slice(0, 15);
    panel.innerHTML = `<div class="np-head"><b>Notifikasi</b><button class="btn btn-secondary btn-sm" onclick="markAllNotifRead()">Tandai dibaca</button></div>`
        + (list.length ? list.map(n => notifItemHtml(n, u)).join('') : '<div class="np-empty">Belum ada notifikasi.</div>')
        + `<div class="np-foot"><a href="#" onclick="event.preventDefault();navigateTo('notifications')">Lihat semua &amp; riwayat notifikasi →</a></div>`;
}
// [Notifikasi › Panel Lonceng & Halaman Notifikasi] Tandai semua dibaca
function markAllNotifRead() {
    markRead(myNotifs().map(n => n.id));
    const panel = document.getElementById('notif-panel');
    if (!panel.classList.contains('hidden')) { toggleNotifPanel(); toggleNotifPanel(); }
    if (currentPage === 'notifications') renderPage('notifications');
}

// [Notifikasi › Panel Lonceng & Halaman Notifikasi] Detail notifikasi dengan tombol ke detail aktivitas
function openNotif(id) {
    const db = getDB(), n = db.notifications.find(x => x.id === id);
    if (!n) return;
    markRead([id]);
    document.querySelectorAll('.np-popup[data-id="' + id + '"]').forEach(e => e.remove());
    document.getElementById('notif-panel').classList.add('hidden');
    const hasLog = n.logId && db.activityLog.some(a => a.id === n.logId);
    openModal(n.title || 'Notifikasi', `<div class="detail-grid">
        <div><label>Waktu</label>${fmtDateTime(n.ts)}</div>
        <div><label>Jenis</label><span class="badge ${notifBadgeClass(n.type)}">${escapeHtml(n.type)}</span></div>
        ${n.ref ? `<div><label>ID Form</label><b>${escapeHtml(n.ref)}</b></div>` : ''}
        ${n.eventCode ? `<div><label>ID Event</label><b>${escapeHtml(n.eventCode)}</b></div>` : ''}</div>
        <p>${escapeHtml(n.text)}</p>
        <div class="rv-actions">
            ${hasLog ? `<button class="btn btn-primary" onclick="showActivity('${n.logId}')">Lihat detail aktivitas</button>` : ''}
            ${n.eventCode ? `<button class="btn btn-secondary" onclick="openEventHistory('${n.eventCode}')">Buka Riwayat Event</button>` : ''}
        </div>`);
    if (currentPage === 'notifications') {
        const area = document.getElementById('content-area'), top = area.scrollTop;
        renderPage('notifications');
        area.scrollTop = top;
    }
}

// [Notifikasi › Pop-up] Pop-up notifikasi baru
function showNotifPopup(n) {
    let box = document.getElementById('popup-container');
    if (!box) { box = document.createElement('div'); box.id = 'popup-container'; box.className = 'popup-container'; document.body.appendChild(box); }
    if (box.querySelector('[data-id="' + n.id + '"]')) return;
    const el = document.createElement('div');
    el.className = 'np-popup np-' + n.type;
    el.dataset.id = n.id;
    el.innerHTML = `<i data-lucide="${notifIcon(n.type)}"></i>
        <div class="np-pop-body" onclick="openNotif('${n.id}')"><b>${escapeHtml(n.title || 'Notifikasi')}</b><div>${escapeHtml(n.text)}</div><small>${fmtDateTime(n.ts)} · ketuk untuk detail</small></div>
        <button class="np-pop-x" aria-label="Tutup">×</button>`;
    el.querySelector('.np-pop-x').onclick = () => el.remove();
    box.appendChild(el);
    while (box.children.length > 4) box.firstChild.remove();
    if (window.lucide) lucide.createIcons();
    setTimeout(() => el.remove(), 9000);
}
// [Notifikasi › Pop-up] Notifikasi yang sudah pernah muncul
const notifSeen = new Set();

// [Notifikasi › Pop-up] Munculkan pop-up notifikasi baru
function pollNotifications(initial) {
    const u = currentUser();
    if (!u) return;
    const fresh = myNotifs().filter(n => !notifSeen.has(n.id));
    fresh.forEach(n => notifSeen.add(n.id));
    fresh.filter(n => !n.readBy.includes(u.id) && (initial || n.by !== u.id)).slice(0, 3).reverse().forEach(showNotifPopup);
    if (fresh.length) { refreshBell(); renderSidebar(); }
}

// [Notifikasi › Topbar] Pasang lonceng dan panel notifikasi
function injectBell() {
    if (document.getElementById('bell-btn')) return;
    const wrap = document.createElement('div');
    wrap.className = 'bell-wrap';
    wrap.innerHTML = `<button id="bell-btn" class="btn-icon" title="Notifikasi" onclick="toggleNotifPanel()"><i data-lucide="bell"></i><span id="bell-badge" class="bell-badge" style="display:none">0</span></button><div id="notif-panel" class="notif-panel hidden"></div>`;
    const right = document.querySelector('.topbar-right');
    right.insertBefore(wrap, document.getElementById('live-clock').nextSibling);
    if (window.lucide) lucide.createIcons();
}
// [Notifikasi] Halaman riwayat notifikasi
function renderNotificationsPage() {
    const F = filterState('notif'), u = currentUser(), all = myNotifs();
    const rows = all.filter(n => dateMatches(F, n.ts) && (F.f === 'all' || !n.readBy.includes(u.id))
        && queryMatches(F.q, [n.title, n.text, n.ref, n.eventCode]));
    return `${filterBar('notif', { placeholder: 'Cari notifikasi / ID Form', years: yearOptions(all.map(n => n.ts)), extra: filterSelect('notif', 'f', [['unread', 'Belum dibaca']], 'Semua') })}
    <div class="table-container"><div class="table-header"><h3>Riwayat Notifikasi (${rows.length}) · belum dibaca ${unreadCount()}</h3>
        <button class="btn btn-secondary btn-sm" onclick="markAllNotifRead()">Tandai semua dibaca</button></div>
        ${rows.length ? rows.map(n => notifItemHtml(n, u)).join('') : '<div class="np-empty">Tidak ada notifikasi.</div>'}</div>`;
}

// ======================================================================
// RIWAYAT AKTIVITAS: dashboard (Aktivitas Terbaru) dan halaman Riwayat Aktivitas
// ======================================================================
// [Dashboard, Riwayat Aktivitas] Badge status (underscore jadi spasi)
const statusBadge = text => `<span class="badge ${statusTone(text)}">${escapeHtml(String(text).replace(/_/g, ' '))}</span>`;
// [Dashboard, Riwayat Aktivitas, Card] Warna badge menurut makna status (menunggu = oranye, ditolak = merah, selesai = hijau)
function statusTone(text) {
    const t = String(text || '').toLowerCase();
    if (/ditolak|hilang|rusak|late|terlambat|habis/.test(t)) return 'badge-danger';
    if (/menunggu|proses|dicari|mt|maintenance/.test(t)) return 'badge-warning';
    if (/pending/.test(t)) return 'badge-pink';
    if (/disetujui|selesai|dikembalikan|aktif|dipinjam|tersedia|ditemukan|aman|baik/.test(t)) return 'badge-success';
    return 'badge-muted';
}
// [Dashboard, Riwayat Aktivitas] Lima jenis aktivitas: pembelian, pengembalian, peminjaman, permintaan, masalah
const ACTIVITY_KINDS = { pembelian: 'Pembelian', pengembalian: 'Pengembalian', peminjaman: 'Peminjaman', permintaan: 'Permintaan', masalah: 'Masalah' };
// [Dashboard, Riwayat Aktivitas (tabel, filter, ekspor)] Jenis aktivitas dari catatan riwayat
function activityKind(a) {
    if (a.coll === 'purchases') return 'pembelian';
    if (a.coll === 'loans') return /pengembalian|dikembalikan/.test(`${a.status} ${a.action}`) ? 'pengembalian' : 'peminjaman';
    if (a.coll === 'requests' || a.coll === 'itemChanges') return 'permintaan';
    return 'masalah';
}
// [Dashboard, Riwayat Aktivitas (tabel & detail)] Nama jenis aktivitas (+ badge EVENT)
const activityKindHtml = a => `${escapeHtml(ACTIVITY_KINDS[activityKind(a)])}${a.eventCode ? ' <span class="badge badge-info">EVENT</span>' : ''}`;
// [Riwayat Aktivitas (tabel & ekspor)] Total unit sebuah aktivitas
const activityTotalQty = a => (a.items || []).reduce((sum, i) => sum + (Number(i.qty) || 0), 0);
// [Riwayat Aktivitas › Tabel] Nama barang, atau nama event beserta jumlah jenis barang
const activityItemsLabel = a => a.eventCode
    ? `${escapeHtml(a.event || '-')}<br><small class="text-muted">${a.items.length} jenis barang</small>`
    : escapeHtml((a.items[0] || {}).name || '-');
// [Dashboard, Riwayat Aktivitas] Gabungkan riwayat lama per barang menjadi satu aktivitas per event
function groupActivities(list) {
    const groups = new Map(), result = [];
    list.forEach(a => {
        if (!a.eventCode) { result.push(a); return; }
        const key = [a.eventCode, a.action, a.ts.slice(0, 16)].join('|');
        const group = groups.get(key);
        if (!group) {
            const copy = { ...a, items: [...(a.items || [])] };
            groups.set(key, copy);
            result.push(copy);
            return;
        }
        a.items.filter(i => !group.items.some(x => x.name === i.name)).forEach(i => group.items.push(i));
        group.title = `${ACTIVITY_KINDS[activityKind(group)]} Event: ${group.event} (${group.items.length} jenis, ${activityTotalQty(group)} unit)`;
    });
    return result;
}

// [Riwayat Aktivitas › Detail] Detail aktivitas: daftar barang (event menampilkan semua barang) dan riwayat transaksi
function showActivity(id) {
    const db = getDB(), a = db.activityLog.find(x => x.id === id);
    if (!a) return;
    const rec = (db[a.coll] || []).find(r => r.id === a.recId) || {};
    const group = a.eventCode ? db.loans.filter(l => l.eventCode === a.eventCode) : [];
    const loans = group.length ? group : (a.coll === 'loans' && rec.id ? [rec] : []);
    const photos = [rec.photo, rec.pendingPhoto, rec.invoicePhoto].filter(Boolean);
    loans.forEach(l => (l.issues || l.pendingIssues || []).forEach(k => { if (k.photo) photos.push(k.photo); }));
    const itemRows = loans.length
        ? loans.map(l => `<li class="rc-item"><span class="rc-item-name">${escapeHtml(l.itemName)}</span><span class="rc-item-qty">${l.qty}</span>
            <span class="rc-item-sub">${escapeHtml(String(l.status).replace(/_/g, ' '))}
                &middot; Kondisi: ${(l.issues || []).map(k => escapeHtml(kendalaLabel(k.type)) + ' ' + k.qty).join(', ') || '-'}</span>
            ${unitDetailsHtml(l.itemId, l.unitNos)}</li>`).join('')
        : `<li class="rc-item"><span class="rc-item-name">${escapeHtml(a.items[0].name)}</span><span class="rc-item-qty">${a.items[0].qty}</span>
            <span class="rc-item-sub">${escapeHtml(String(rec.status || rec.level || a.status).replace(/_/g, ' '))}</span>
            ${rec.unitNo ? unitDetailsHtml(rec.itemId, [rec.unitNo], { [rec.unitNo]: rec.unitSnap }) : (rec.unitNos ? unitDetailsHtml(rec.itemId, rec.unitNos) : '')}</li>`;
    const history = db.activityLog.filter(x => x.ref === a.ref).sort((x, y) => x.ts.localeCompare(y.ts));
    openModal('Detail ' + a.ref, `<div class="detail-grid">
        <div><label>ID Form</label><b>${escapeHtml(a.ref)}</b>${rec.returnCode ? '<br><small>Pengembalian: ' + escapeHtml(rec.returnCode) + '</small>' : ''}</div>
        <div><label>ID Event</label>${a.eventCode ? escapeHtml(a.eventCode) : '-'}</div>
        <div><label>ID Aktivitas</label>${escapeHtml(a.id)}</div><div><label>Nama aktivitas</label>${escapeHtml(a.title)}</div>
        <div><label>Nama pengguna</label>${escapeHtml(a.who || a.user)}</div><div><label>Tanggal aktivitas</label>${fmtDateTime(a.ts)}</div>
        <div><label>Jenis</label>${activityKindHtml(a)}</div>
        <div><label>Status</label>${statusBadge(a.status)}</div></div>
        ${a.event ? `<p><label>Kegiatan / Event</label>${escapeHtml(a.event)}</p>` : ''}
        <h4>${a.eventCode ? 'Daftar barang event' : 'Barang'}</h4>
        <ul class="rc-items">${itemRows}</ul>
        <p><label>Catatan</label>${escapeHtml(a.note || rec.notes || rec.note || rec.returnNotes || '-')}</p>
        ${photos.length ? `<p><label>Foto</label>${photos.slice(0, 6).map(p => thumbHtml(p)).join(' ')}</p>` : ''}
        <h4>Riwayat transaksi</h4><ul class="rv-log">${history.map(x => `<li>${fmtDateTime(x.ts)} · ${escapeHtml(x.action)} · ${escapeHtml(x.user)}</li>`).join('')}</ul>
        ${a.eventCode ? `<button class="btn btn-primary" onclick="openEventHistory('${a.eventCode}')">Buka Riwayat Event</button>` : ''}`);
}

// [Detail aktivitas, Barang Rusak, Barang Hilang] Foto kecil yang bisa diperbesar
function thumbHtml(src, label) {
    return src ? `<img src="${src}" class="thumb" onclick="openAttachmentLightbox(this.src,'${label || 'Foto'}','image/jpeg')" title="Lihat foto">` : '-';
}
// [Riwayat Aktivitas › Filter] Pilihan filter jenis aktivitas
const HISTORY_CATEGORIES = Object.entries(ACTIVITY_KINDS);
// [Riwayat Aktivitas › Tabel & Ekspor] Aktivitas sesuai filter, digabung per event
function filteredActivityLog() {
    const F = filterState('history');
    const list = getDB().activityLog.filter(a => {
        if (F.cat && activityKind(a) !== F.cat) return false;
        return dateMatches(F, a.date) && queryMatches(F.q, [a.id, a.ref, a.eventCode, a.title, a.who, a.user, a.action, a.event, a.note]);
    }).sort((a, b) => b.ts.localeCompare(a.ts));
    return groupActivities(list);
}
// [Riwayat Aktivitas] Filter, kartu aktivitas, ekspor, dan hapus riwayat
function renderHistoryPage() {
    const rows = filteredActivityLog(), all = getDB().activityLog, canDelete = hasRole('manajemen');
    const menu = a => canDelete ? kebabMenu([{ label: 'Hapus riwayat ini', action: `deleteActivity('${a.id}')`, danger: true }]) : '';
    return `${filterBar('history', { placeholder: 'Cari ID / barang / pengguna / aktivitas', years: yearOptions(all.map(a => a.date)), extra: filterSelect('history', 'cat', HISTORY_CATEGORIES, 'Semua jenis') })}
    ${rcHead(`Riwayat Aktivitas (${rows.length})`, '· disimpan permanen, hanya Manajemen yang dapat menghapus',
        `<button class="btn btn-secondary btn-sm" onclick="exportActivityLog('csv')"><i data-lucide="file-spreadsheet"></i>Excel</button>
         <button class="btn btn-secondary btn-sm" onclick="exportActivityLog('pdf')"><i data-lucide="printer"></i>PDF</button>
         ${canDelete ? '<button class="btn btn-danger btn-sm" onclick="deleteAllActivityLog()"><i data-lucide="trash-2"></i>Hapus Semua Riwayat</button>' : ''}`)}
    ${rcList(rows.map(a => activityCard(a, { menu: menu(a), kind: true })), 'Tidak ada riwayat.')}`;
}

// [Riwayat Aktivitas] Manajemen menghapus seluruh riwayat
function deleteAllActivityLog() {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    const db = getDB();
    if (!db.activityLog.length) { toast('Riwayat sudah kosong.', 'warning'); return; }
    if (!confirm('Hapus SEMUA ' + db.activityLog.length + ' riwayat aktivitas? Sebaiknya ekspor Excel dulu. Tindakan ini tidak dapat dibatalkan.')) return;
    db.activityLog = [];
    persistDB(db);
    toast('Seluruh riwayat aktivitas dihapus.', 'warning');
    renderPage('history');
}

// [Riwayat Aktivitas › Tabel › Menu titik tiga] Manajemen menghapus satu riwayat
function deleteActivity(id) {
    if (!requireRole(['manajemen'], 'Manajemen')) return;
    if (!confirm('Hapus riwayat ini? Tindakan tidak dapat dibatalkan.')) return;
    const db = getDB();
    db.activityLog = db.activityLog.filter(a => a.id !== id);
    persistDB(db);
    toast('Riwayat dihapus.', 'warning');
    renderPage('history');
}
// [Riwayat Aktivitas] Ekspor Excel atau PDF
function exportActivityLog(type) {
    const head = ['ID Form', 'ID Aktivitas', 'Tanggal', 'Waktu', 'Pengguna', 'Jenis', 'Barang', 'Jumlah', 'Aksi', 'Status', 'Catatan'];
    const rows = filteredActivityLog().map(a => [a.ref, a.id, a.date, fmtDateTime(a.ts), a.who || a.user, ACTIVITY_KINDS[activityKind(a)],
        a.items.map(i => `${i.name} (${i.qty})`).join('; '), activityTotalQty(a), a.action, a.status, a.note]);
    if (type === 'csv') downloadCsv('riwayat-aktivitas.csv', [head, ...rows]);
    else printTable('Riwayat Aktivitas Gudang', head, rows);
}

// ======================================================================
// EKSPOR & CETAK
// ======================================================================
// [Riwayat Aktivitas, Peminjaman Event] Unduh file
function downloadBlob(name, blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
// [Riwayat Aktivitas] Unduh CSV
function downloadCsv(name, rows) {
    const csv = '\ufeff' + rows.map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    downloadBlob(name, new Blob([csv], { type: 'text/csv;charset=utf-8' }));
}

// [Peminjaman Event] Unduh tabel HTML sebagai Excel
function downloadExcelHtml(name, bodyHtml) {
    const doc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>${bodyHtml}</body></html>`;
    downloadBlob(name, new Blob(['\ufeff' + doc], { type: 'application/vnd.ms-excel;charset=utf-8' }));
}

// [Riwayat Aktivitas, Peminjaman, Pengajuan Pembelian] Isi area cetak lalu buka dialog cetak
function printHtml(html) {
    document.getElementById('print-area').innerHTML = html;
    window.print();
}
// [Riwayat Aktivitas] Cetak tabel
function printTable(title, head, rows) {
    printHtml(`<h2>${escapeHtml(title)}</h2><p>Dicetak ${fmtDateTime(new Date())}</p>
        <table class="print-table"><thead><tr>${head.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c == null ? '' : c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
}

// ======================================================================
// KOMPONEN CARD: kartu pengganti tabel di semua halaman
// ======================================================================
// [Semua halaman › Card] Buka atau tutup detail sebuah kartu
function toggleRc(el) { el.closest('.rc').classList.toggle('open'); }

// [Semua halaman › Card] Baris "N Barang" / "Detail": membuka detail kartu, atau menjalankan aksi (mis. buka modal) bila ada onclick
function rcFoot(f) {
    return `<button type="button" class="rc-foot" onclick="${f.onclick || 'toggleRc(this)'}">
        <span class="rc-count"><i data-lucide="${f.icon || 'archive'}"></i>${f.label}</span>
        <span class="rc-foot-right">${f.right ? `<span>${f.right}</span>` : ''}<i data-lucide="${f.onclick ? 'chevron-right' : 'chevron-down'}" class="rc-chev"></i></span>
    </button>`;
}

// [Semua halaman › Card] Satu kartu data. date dan code berupa teks biasa; field lain berupa HTML yang sudah di-escape pemanggil
// c: { date, code, badges, menu, title, onTitle, titleRight, titleSub, left, right, extra, note, foot, detail, actions, cls }
function rcCard(c) {
    return `<article class="rc${c.cls ? ' ' + c.cls : ''}">
        <div class="rc-top">
            <div class="rc-tags">${c.date ? `<span class="rc-chip">${escapeHtml(c.date)}</span>` : ''}${c.code ? `<span class="rc-code">${escapeHtml(c.code)}</span>` : ''}</div>
            <div class="rc-badges">${c.badges || ''}${c.menu || ''}</div>
        </div>
        <div class="rc-title-row">
            <div class="rc-title${c.onTitle ? ' rc-clickable' : ''}"${c.onTitle ? ` onclick="${c.onTitle}"` : ''}>${c.title}</div>
            ${c.titleRight ? `<div><div class="rc-title-right">${c.titleRight}</div>${c.titleSub ? `<div class="rc-title-sub">${c.titleSub}</div>` : ''}</div>` : ''}
        </div>
        ${c.left || c.right ? `<div class="rc-meta"><span class="rc-left">${c.left || ''}</span><span class="rc-right">${c.right || ''}</span></div>` : ''}
        ${c.extra ? `<div class="rc-extra">${c.extra}</div>` : ''}
        ${c.note ? `<div class="rc-note">${c.note}</div>` : ''}
        ${c.foot ? rcFoot(c.foot) : ''}
        ${c.detail ? `<div class="rc-detail">${c.detail}</div>` : ''}
        ${c.actions ? `<div class="rc-actions">${c.actions}</div>` : ''}
    </article>`;
}

// [Semua halaman › Card] Daftar kartu, atau pesan kosong bila tidak ada data
function rcList(cards, emptyText, cls) {
    return cards.length
        ? `<div class="rc-list${cls ? ' ' + cls : ''}">${cards.join('')}</div>`
        : `<div class="rc-empty"><i data-lucide="inbox"></i><div>${emptyText}</div></div>`;
}

// [Semua halaman › Card] Judul bagian di atas daftar kartu (catatan kecil dan tombol di kanan opsional)
const rcHead = (title, note, actionsHtml) => `<div class="rc-head"><h3>${title}${note ? ` <small class="text-muted">${note}</small>` : ''}</h3>${actionsHtml ? `<div class="rv-actions">${actionsHtml}</div>` : ''}</div>`;

// [Card › Detail] Daftar barang peminjaman dengan jumlah dan nomor unit
const rcItemsHtml = loans => `<ul class="rc-items">${loans.map(l => `<li class="rc-item">
    <span class="rc-item-name">${escapeHtml(l.itemName)}</span><span class="rc-item-qty">${l.qty}</span>
    ${unitDetailsHtml(l.itemId, l.unitNos)}</li>`).join('')}</ul>`;

// [Popup › Detail] Daftar label dan nilai (pengganti tabel dua kolom)
const kvListHtml = pairs => `<dl class="kv-list">${pairs.map(([label, value]) => `<div class="kv-row"><dt>${escapeHtml(label)}</dt><dd>${value === '' || value == null ? '-' : escapeHtml(value)}</dd></div>`).join('')}</dl>`;

// [Card › Detail] Satu blok catatan berlabel (kosong tampil "-")
const rcNoteHtml = (label, text) => `<div class="rc-detail-note"><b>${escapeHtml(label)}</b>${escapeHtml(text || '-')}</div>`;

// ======================================================================
// KOMPONEN TABEL BERSAMA
// ======================================================================
// [Data Barang, Peminjaman, Riwayat Aktivitas › Tabel] Menu titik tiga
function kebabMenu(options) {
    return `<div class="kebab"><button type="button" class="kebab-btn" onclick="toggleKebab(this, event)" aria-label="Menu aksi">&#8942;</button>
        <div class="kebab-menu hidden">${options.map(o => `<button type="button" class="${o.danger ? 'danger' : ''}"
            onclick="event.stopPropagation(); closeKebabs(); ${o.action}">${escapeHtml(o.label)}</button>`).join('')}</div></div>`;
}
// [Menu titik tiga] Buka/tutup menu
function toggleKebab(btn, e) {
    e.stopPropagation();
    const menu = btn.nextElementSibling;
    const wasOpen = !menu.classList.contains('hidden');
    closeKebabs();
    if (wasOpen) return;
    menu.classList.remove('hidden');
    const r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 4) + 'px';
    menu.style.right = (window.innerWidth - r.right) + 'px';
}
// [Menu titik tiga] Tutup semua menu
function closeKebabs() {
    document.querySelectorAll('.kebab-menu').forEach(m => m.classList.add('hidden'));
}

// [Peminjaman, Pengembalian › Card] Teks rentang tanggal
const dateRange = (from, to) => `${fmtDate(from)} – ${to ? fmtDate(to) : '-'}`;

// ======================================================================
// FORM PEMINJAMAN (detail event dan cetak PDF; tidak terpengaruh unit)
// ======================================================================
// [Peminjaman › Cetak & Detail Event] Data form dari daftar peminjaman
function loanFormModel(loans) {
    const first = loans[0];
    const returnDates = loans.map(l => l.returnDate).filter(Boolean).sort();
    const allReturned = loans.every(l => l.status === 'dikembalikan');
    return {
        code: first.eventId ? first.eventCode : first.code,
        eventName: first.eventName, eventLocation: first.eventLocation, borrowDate: first.borrowDate,
        returnDate: allReturned && returnDates.length ? returnDates[returnDates.length - 1] : first.returnPlan,
        peminjam: first.eventId ? (first.requestedBy || first.borrower) : first.borrower,
        adminName: first.adminApprovedBy,
        items: loans.map(l => ({ itemId: l.itemId, itemName: l.itemName, qty: l.qty }))
    };
}
// [Peminjaman › Cetak & Detail Event] Simbol checkbox form
const CHECKBOX = '&#9633;';

// [Peminjaman › Cetak & Detail Event] HTML form peminjaman barang
function buildLoanFormHtml(model, opts = {}) {
    const info = [
        ['ID Form', model.code], ['Nama Event', model.eventName], ['Lokasi', model.eventLocation],
        ['Tanggal Peminjaman', model.borrowDate ? fmtDate(model.borrowDate) : ''],
        ['Tanggal Pengembalian', model.returnDate ? fmtDate(model.returnDate) : ''],
        ['Nama Peminjam', model.peminjam], ['Penyedia Barang (Admin)', model.adminName]
    ].filter(([, v]) => v);
    const rows = model.items.map((it, i) => `<tr><td class="c">${i + 1}</td><td>${escapeHtml(it.itemId)}</td><td>${escapeHtml(it.itemName)}</td>
        <td class="c">${it.qty}</td><td class="c">${CHECKBOX}</td><td class="c">${CHECKBOX}</td><td class="c">${CHECKBOX}</td><td class="c">${CHECKBOX}</td><td></td></tr>`).join('');
    const sign = (role, name) => `<td><strong>${role}</strong><div class="sign-space"></div>(${escapeHtml(name || '...........................')})</td>`;
    return `<h2 class="form-title">FORM PEMINJAMAN BARANG</h2>
        <table class="form-info">${info.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>: ${escapeHtml(v)}</td></tr>`).join('')}</table>
        <table class="form-items"${opts.excel ? ' border="1"' : ''}>
            <thead><tr><th rowspan="2">No</th><th rowspan="2">ID Barang</th><th rowspan="2">Nama Barang</th><th rowspan="2">Jumlah</th><th colspan="4">Checklist</th><th rowspan="2">Catatan</th></tr>
            <tr><th>Admin</th><th>Ambil</th><th>Kembali</th><th>Admin</th></tr></thead>
            <tbody>${rows}</tbody></table>
        <table class="form-sign"><tr>${sign('Penyedia Barang', model.adminName)}${sign('Peminjam', model.peminjam)}</tr></table>`;
}

// [Peminjaman › Tabel › Menu titik tiga] Cetak peminjaman reguler
function printSingleLoan(loanId) {
    const loan = getDB().loans.find(l => l.id === loanId);
    if (loan) printHtml(`<div class="form-doc">${buildLoanFormHtml(loanFormModel([loan]))}</div>`);
}

// [Peminjaman › Tabel › Menu titik tiga] Cetak peminjaman event
function printEventLoan(eventId) {
    const loans = getDB().loans.filter(l => l.eventId === eventId && l.status !== 'ditolak');
    if (loans.length) printHtml(`<div class="form-doc">${buildLoanFormHtml(loanFormModel(loans))}</div>`);
}

// [Peminjaman › Tabel › Detail] Detail peminjaman event
function showEventDetail(eventId) {
    const loans = getDB().loans.filter(l => l.eventId === eventId);
    if (!loans.length) return;
    openModal('Detail Event · ' + loans[0].eventName, `
        <div class="form-doc">${buildLoanFormHtml(loanFormModel(loans))}</div>
        <div class="rv-actions" style="margin-top:16px">
            <button class="btn btn-secondary" onclick="printEventLoan('${eventId}')"><i data-lucide="printer"></i>Print</button>
            <button class="btn btn-secondary" onclick="exportEventForm('${eventId}')"><i data-lucide="file-spreadsheet"></i>Excel</button>
        </div>`);
}
// [Peminjaman › Detail Event] Ekspor form event ke Excel
function exportEventForm(eventId) {
    const loans = getDB().loans.filter(l => l.eventId === eventId && l.status !== 'ditolak');
    if (loans.length) downloadExcelHtml('form-peminjaman-' + (loans[0].eventCode || eventId) + '.xls', buildLoanFormHtml(loanFormModel(loans), { excel: true }));
}

// [Riwayat Aktivitas, Notifikasi] Buka riwayat event
function openEventHistory(code) {
    const db = getDB(), loan = db.loans.find(l => l.eventCode === code);
    closeModal();
    if (!loan) return;
    const done = db.loans.filter(l => l.eventId === loan.eventId).every(l => l.status === 'dikembalikan');
    if (done) { returnTab = 'event'; navigateTo('returns'); } else { loanTab = 'aktif'; navigateTo('loans'); }
    showEventDetail(loan.eventId);
}

// ======================================================================
// PEMINJAMAN › Tabel Menunggu Persetujuan, Sedang Dipinjam, Riwayat Penolakan
// ======================================================================
// [Peminjaman › Card] Data bantu sekali hitung per halaman: lokasi barang berdasarkan ID barang
function loanCtx(db) {
    const loc = {};
    (db || getDB()).items.forEach(i => { loc[i.id] = i.location || ''; });
    return { loc };
}

// [Peminjaman › Card] Tombol Setujui/Tolak (menunggu persetujuan) atau Proses Pengembalian (sedang dipinjam); mode lain tanpa tombol
function loanActionsHtml(mode, id, isEvent) {
    const all = isEvent ? ' Semua' : '';
    if (mode === 'pending') {
        return hasRole('admin')
            ? `<button class="btn btn-sm btn-success" onclick="${isEvent ? `approveEventLoan('${id}')` : `approveLoanStage('${id}','admin')`}">Setujui${all}</button>
               <button class="btn btn-sm btn-danger" onclick="${isEvent ? `rejectEventLoan('${id}')` : `rejectLoan('${id}')`}">Tolak${all}</button>`
            : '<span class="rc-wait">Menunggu proses Admin</span>';
    }
    if (mode === 'active' && hasRole(...ROLE_ADM)) {
        return `<button class="btn btn-sm btn-success" onclick="${isEvent ? `openEventReturnForm('${id}')` : `openReturnForm('${id}')`}">Proses Pengembalian${isEvent ? ' Event' : ''}</button>`;
    }
    return '';
}

// [Peminjaman › Card] Nama peminjam dan "Disetujui" / "Ditolak" (nama orang yang memproses)
function loanPeopleHtml(mode, borrower, l) {
    if (mode === 'rejected') return `${escapeHtml(borrower)}<small>Ditolak: ${escapeHtml(l.rejectedBy || '-')}</small>`;
    return `${escapeHtml(borrower)}<small>Disetujui: ${mode === 'pending' ? 'Menunggu Admin' : escapeHtml(l.adminApprovedBy || '-')}</small>`;
}

// [Peminjaman › Card Event] Tanggal, nama event, peminjam dan disetujui, lokasi, lalu detail barang + catatan
function eventLoanCard(loans, mode) {
    const f = loans[0], rejected = mode === 'rejected';
    return rcCard({
        date: dateRange(f.borrowDate, f.returnPlan), code: f.eventCode || '-', badges: loanStatusBadge(f.status),
        menu: rejected ? '' : kebabMenu([{ label: 'Print', action: `printEventLoan('${f.eventId}')` }]),
        title: escapeHtml(f.eventName),
        left: loanPeopleHtml(mode, f.requestedBy || f.borrower, f), right: escapeHtml(f.eventLocation || '-'),
        foot: { icon: 'archive', label: `${loans.length} Barang` },
        detail: rcItemsHtml(loans) + rcNoteHtml(rejected ? 'Alasan penolakan / catatan' : 'Catatan', rejected ? (f.rejectReason || f.notes) : f.notes)
            + `<div class="rc-actions"><button class="btn btn-sm" onclick="showEventDetail('${f.eventId}')"><i data-lucide="eye"></i>Lihat Form</button></div>`,
        actions: loanActionsHtml(mode, f.eventId, true)
    });
}

// [Peminjaman › Card Reguler] Tanggal, nama barang, peminjam dan disetujui, lokasi barang, lalu detail catatan
function regularLoanCard(l, mode, ctx) {
    const rejected = mode === 'rejected';
    return rcCard({
        date: dateRange(l.borrowDate, l.returnPlan), code: l.code || '-', badges: loanStatusBadge(l.status),
        menu: rejected ? '' : kebabMenu([{ label: 'Print', action: `printSingleLoan('${l.id}')` }]),
        title: `${escapeHtml(l.itemName)} (${l.qty})`,
        left: loanPeopleHtml(mode, l.borrower, l), right: escapeHtml(((ctx || loanCtx()).loc[l.itemId]) || '-'),
        foot: { icon: 'file-text', label: 'Detail' },
        detail: rcNoteHtml(rejected ? 'Alasan penolakan / catatan' : 'Catatan', rejected ? (l.rejectReason || l.notes) : l.notes)
            + unitBlockHtml('Unit dipinjam', l.itemId, l.unitNos),
        actions: loanActionsHtml(mode, l.id, false)
    });
}

// [Peminjaman › Card] Dua daftar: Event di atas, Reguler di bawah
function loanCardsHtml(list, mode) {
    const { groups, singles } = groupLoansByEvent(list), ctx = loanCtx();
    const empty = mode === 'pending' ? 'Tidak ada pengajuan yang menunggu persetujuan.' : 'Tidak ada peminjaman aktif.';
    return rcHead('Peminjaman Event') + rcList(Object.keys(groups).map(id => eventLoanCard(groups[id], mode)), empty)
        + rcHead('Peminjaman Reguler') + rcList(singles.map(l => regularLoanCard(l, mode, ctx)), empty);
}

// [Peminjaman › Riwayat Penolakan] Daftar kartu penolakan per kategori
function rejectedLoanCards(list, kind) {
    const { groups, singles } = groupLoansByEvent(list);
    if (kind === 'event') return rcList(Object.keys(groups).map(id => eventLoanCard(groups[id], 'rejected')), 'Tidak ada riwayat penolakan event.');
    const ctx = loanCtx();
    return rcList(singles.map(l => regularLoanCard(l, 'rejected', ctx)), 'Tidak ada riwayat penolakan reguler.');
}

// [Peminjaman] Isi tab Menunggu Persetujuan, Sedang Dipinjam, Riwayat Penolakan
function renderLoanListTab(db) {
    const u = currentUser();
    if (loanTab === 'persetujuan') {
        const list = db.loans.filter(l => l.status === 'menunggu_admin' && (u.role !== 'staff' || l.requestedBy === u.name))
            .sort((a, b) => new Date(b.borrowDate) - new Date(a.borrowDate));
        return loanCardsHtml(list, 'pending');
    }
    if (loanTab === 'aktif') {
        return loanCardsHtml(db.loans.filter(l => l.status === 'dipinjam').sort((a, b) => new Date(b.borrowDate) - new Date(a.borrowDate)), 'active');
    }
    const F = filterState('loanHistory');
    const rejected = db.loans.filter(l => l.status === 'ditolak');
    const list = rejected.filter(l => !!l.eventId === (F.kind === 'event') && dateMatches(F, l.rejectedDate || l.borrowDate)
        && queryMatches(F.q, [l.code, l.eventCode, l.itemId, l.itemName, l.borrower, l.requestedBy, l.eventName, l.rejectedBy]))
        .sort((a, b) => new Date(b.rejectedDate) - new Date(a.rejectedDate));
    const kindSelect = `<select onchange="setFilter('loanHistory','kind',this.value)">
        <option value="reguler" ${F.kind !== 'event' ? 'selected' : ''}>Kategori: Reguler</option><option value="event" ${F.kind === 'event' ? 'selected' : ''}>Kategori: Event</option></select>`;
    return filterBar('loanHistory', { placeholder: 'Cari ID Form / barang / peminjam', years: yearOptions(rejected.map(l => l.rejectedDate || l.borrowDate)), extra: kindSelect })
        + rejectedLoanCards(list, F.kind);
}

// ======================================================================
// HALAMAN: PENGEMBALIAN (persetujuan dan riwayat)
// ======================================================================
// [Pengembalian › Riwayat] Pengembalian tanpa kendala
function returnIsClean(l) {
    return Array.isArray(l.issues) ? l.issues.length === 0 : (l.condition || 'baik') === 'baik';
}

// [Pengembalian › Menunggu Persetujuan] Tahap persetujuan Admin dan Manajemen
const RETURN_STAGES = [
    { status: 'menunggu_admin_pengembalian', role: 'admin', label: 'Menunggu Pemeriksaan Admin', who: 'Admin',
      single: ['approveReturnAdmin', 'rejectReturnAdmin'], event: ['approveEventReturnAdmin', 'rejectEventReturnAdmin'] },
    { status: 'menunggu_manajemen_pengembalian', role: 'manajemen', label: 'Menunggu Approval Manajemen', who: 'Manajemen',
      single: ['approveReturnManajemen', 'rejectReturnManajemen'], event: ['approveEventReturnManajemen', 'rejectEventReturnManajemen'] }
];

// [Pengembalian › Menunggu Persetujuan] Tombol sesuai tahap
function returnStageButtons(stage, id, isEvent) {
    if (!hasRole(stage.role)) return `<span class="rc-wait">Menunggu proses ${stage.who}</span>`;
    const [approve, reject] = isEvent ? stage.event : stage.single, all = isEvent ? ' Semua' : '';
    return `<button class="btn btn-sm btn-success" onclick="${approve}('${id}')">Setujui${all}</button>
            <button class="btn btn-sm btn-danger" onclick="${reject}('${id}')">Tolak${all}</button>`;
}
// [Pengembalian › Card] Teks "Disetujui" menurut tahap persetujuan
function returnApprovedText(stage, loan) {
    return stage.role === 'admin' ? 'Menunggu Admin' : `${loan.adminReturnApprovedBy || '-'} (menunggu Manajemen)`;
}
// [Pengembalian › Card] Badge tahap persetujuan
const returnStageBadge = stage => `<span class="badge ${stage.role === 'admin' ? 'badge-warning' : 'badge-purple'}">${stage.label}</span>`;
// [Pengembalian › Card] Daftar barang event beserta kondisi pengembaliannya
const returnItemsHtml = (loans, conditionOf) => `<ul class="rc-items">${loans.map(l => `<li class="rc-item">
    <span class="rc-item-name">${escapeHtml(l.itemName)}</span><span class="rc-item-qty">${l.qty}</span>
    <span class="rc-item-sub">${conditionOf(l)}</span>${unitDetailsHtml(l.itemId, l.unitNos)}</li>`).join('')}</ul>`;

// [Pengembalian › Menunggu Persetujuan › Card Event] Pengembalian event menunggu Admin atau Manajemen
function returnEventCard(stage, loans) {
    const f = loans[0];
    const notes = [...new Set(loans.map(l => l.pendingReturnNotes).filter(Boolean))].join(' | ');
    return rcCard({
        date: fmtDate(f.returnSubmittedDate), code: f.eventCode || '-', badges: returnStageBadge(stage),
        title: escapeHtml(f.eventName),
        left: `${escapeHtml(f.requestedBy || f.borrower)}<small>Disetujui: ${escapeHtml(returnApprovedText(stage, f))}</small>`, right: escapeHtml(f.eventLocation || '-'),
        foot: { icon: 'archive', label: `${loans.length} Barang` },
        detail: returnItemsHtml(loans, pendingConditionCell) + rcNoteHtml('Catatan', notes)
            + `<div class="rc-actions"><button class="btn btn-sm" onclick="showEventReturnDetail('${f.eventId}')"><i data-lucide="eye"></i>Lihat Kendala</button></div>`,
        actions: returnStageButtons(stage, f.eventId, true)
    });
}
// [Pengembalian › Menunggu Persetujuan › Card Reguler] Pengembalian satu barang menunggu Admin atau Manajemen
function returnRegularCard(stage, l, ctx) {
    return rcCard({
        date: fmtDate(l.returnSubmittedDate), code: l.code || '-', badges: returnStageBadge(stage),
        title: `${escapeHtml(l.itemName)} (${l.qty})`,
        left: `${escapeHtml(l.borrower)}<small>Disetujui: ${escapeHtml(returnApprovedText(stage, l))}</small>`, right: escapeHtml(ctx.loc[l.itemId] || '-'),
        foot: { icon: 'file-text', label: 'Detail' },
        detail: `<div class="rc-detail-note"><b>Kondisi</b>${pendingConditionCell(l)}</div>` + rcNoteHtml('Catatan', l.pendingReturnNotes)
            + unitBlockHtml('Unit dikembalikan', l.itemId, l.unitNos)
            + `<div class="rc-actions"><button class="btn btn-sm" onclick="viewKendalaDetail('${l.id}')"><i data-lucide="eye"></i>Lihat Kendala</button></div>`,
        actions: returnStageButtons(stage, l.id, false)
    });
}

// [Pengembalian › Menunggu Persetujuan] Kartu pengembalian sesuai tahap
function renderReturnApprovalTab() {
    const db = getDB(), u = currentUser(), ctx = loanCtx(db);
    const eventCards = [], regularCards = [];
    RETURN_STAGES.forEach(stage => {
        const list = db.loans.filter(l => l.status === stage.status && (u.role !== 'staff' || l.returnSubmittedBy === u.name))
            .sort((a, b) => new Date(b.returnSubmittedDate) - new Date(a.returnSubmittedDate));
        const { groups, singles } = groupLoansByEvent(list);
        Object.keys(groups).forEach(id => eventCards.push(returnEventCard(stage, groups[id])));
        singles.forEach(l => regularCards.push(returnRegularCard(stage, l, ctx)));
    });
    const empty = 'Tidak ada pengajuan pengembalian yang menunggu persetujuan.';
    return rcHead('Pengembalian Event') + rcList(eventCards, empty) + rcHead('Pengembalian Reguler') + rcList(regularCards, empty);
}

// [Pengembalian › Detail] Isi detail kendala satu pengembalian
function kendalaDetailBody(loan) {
    const issues = Array.isArray(loan.pendingIssues) ? loan.pendingIssues : (Array.isArray(loan.issues) ? loan.issues : null);
    const returnNotes = loan.pendingReturnNotes || loan.returnNotes;
    const notesHtml = returnNotes ? `<p><strong>Catatan pengembalian:</strong> ${escapeHtml(returnNotes)}</p>` : '';
    if (!issues) {
        return `<p>Kondisi: ${conditionBadge(loan.pendingCondition || loan.condition)}</p>
            <p class="text-muted">${escapeHtml(loan.pendingChronology || 'Tidak ada keterangan tambahan.')}</p>${notesHtml}`;
    }
    const total = kendalaTotalQty(issues), good = Math.max(0, loan.qty - total);
    return `<p class="text-muted" style="margin-bottom:12px;">Total dikembalikan: <strong>${loan.qty} unit</strong> &middot;
            Bermasalah: <strong>${total} unit</strong> &middot; Aman: <strong>${good} unit</strong></p>
        ${issues.length ? issues.map(k => `<div class="kendala-row">
            <div class="kendala-row-head"><span class="badge ${kendalaBadgeClass(k.type)}">${kendalaLabel(k.type)}: ${k.qty} unit</span></div>
            ${k.unitNos && k.unitNos.length ? `<div style="margin-bottom:6px;"><strong>Unit bermasalah:</strong>${unitDetailsHtml(loan.itemId, k.unitNos)}</div>` : ''}
            <p style="margin:0 0 6px;"><strong>${k.type === 'habis' ? 'Catatan' : 'Kronologi'}:</strong> ${escapeHtml(k.note || '-')}</p>
            ${k.photo ? `<img src="${k.photo}" class="kendala-detail-photo">` : '<p class="text-muted" style="margin:0;">Tidak ada foto bukti.</p>'}
        </div>`).join('') : '<p class="text-muted">Tidak ada kendala yang dilaporkan.</p>'}${notesHtml}`;
}
// [Pengembalian › Detail] Detail pengembalian reguler
function viewKendalaDetail(loanId) {
    const loan = getDB().loans.find(l => l.id === loanId);
    if (loan) openModal(`Detail Pengembalian - ${loan.itemName}`, kendalaDetailBody(loan));
}

// [Pengembalian › Detail] Detail pengembalian event
function showEventReturnDetail(eventId) {
    const loans = getDB().loans.filter(l => l.eventId === eventId && l.status !== 'ditolak');
    if (!loans.length) return;
    openModal(`Detail Pengembalian Event: ${loans[0].eventName}`, loans.map(l =>
        `<h4>${escapeHtml(l.itemName)} <small class="text-muted">(${escapeHtml(l.itemId)}) · ${l.qty} unit</small></h4>${kendalaDetailBody(l)}`).join('<hr>'));
}

// [Pengembalian › Riwayat Reguler] Kartu riwayat pengembalian reguler
function renderRegularReturnHistory() {
    const db = getDB(), F = filterState('returnHistory'), ctx = loanCtx(db);
    const finished = db.loans.filter(l => l.status === 'dikembalikan' && !l.eventId);
    const rows = finished.filter(l => dateMatches(F, l.returnDate) && queryMatches(F.q, [l.code, l.returnCode, l.itemId, l.itemName, l.borrower]))
        .sort((a, b) => new Date(b.returnDate) - new Date(a.returnDate));
    const cards = rows.map(l => rcCard({
        date: fmtDate(l.returnDate), code: l.returnCode || l.code || '-',
        badges: returnIsClean(l) ? '<span class="badge badge-success">Aman</span>' : historyConditionCell(l),
        title: `${escapeHtml(l.itemName)} (${l.qty})`,
        left: `${escapeHtml(l.borrower)}<small>Disetujui: ${escapeHtml(l.returnApprovedBy || l.processedBy || '-')}</small>`, right: escapeHtml(ctx.loc[l.itemId] || '-'),
        foot: { icon: 'file-text', label: 'Detail' },
        detail: rcNoteHtml('Catatan', l.returnNotes) + unitBlockHtml('Unit dikembalikan', l.itemId, l.unitNos)
            + (returnIsClean(l) ? '' : `<div class="rc-actions"><button class="btn btn-sm" onclick="viewKendalaDetail('${l.id}')"><i data-lucide="eye"></i>Lihat Kendala</button></div>`)
    }));
    return filterBar('returnHistory', { placeholder: 'Cari ID Form / barang / peminjam', years: yearOptions(finished.map(l => l.returnDate)) })
        + rcList(cards, 'Tidak ada riwayat reguler.');
}

// [Pengembalian › Riwayat Event] Kartu riwayat event yang sudah selesai dikembalikan
function renderEventHistoryTab() {
    const db = getDB(), F = filterState('events');
    const { groups } = groupLoansByEvent(db.loans.filter(l => l.eventId && l.status !== 'ditolak'));
    const events = Object.values(groups).filter(ls => ls.every(l => l.status === 'dikembalikan'))
        .map(ls => ({ loans: ls, first: ls[0], model: loanFormModel(ls) }));
    const rows = events.filter(e => dateMatches(F, e.model.returnDate)
        && queryMatches(F.q, [e.first.eventCode, e.first.eventName, e.first.requestedBy, e.first.borrower, e.loans.map(l => l.itemName).join(' ')]))
        .sort((a, b) => (b.model.returnDate || '').localeCompare(a.model.returnDate || ''));
    const cards = rows.map(e => rcCard({
        date: dateRange(e.model.borrowDate, e.model.returnDate), code: e.first.eventCode || '-', badges: '<span class="badge badge-success">Selesai</span>',
        title: escapeHtml(e.first.eventName),
        left: `${escapeHtml(e.first.requestedBy || e.first.borrower)}<small>Disetujui: ${escapeHtml(e.first.returnApprovedBy || e.first.processedBy || '-')}</small>`, right: escapeHtml(e.first.eventLocation || '-'),
        foot: { icon: 'archive', label: `${e.loans.length} Barang` },
        detail: rcItemsHtml(e.loans) + rcNoteHtml('Catatan', [...new Set(e.loans.map(l => l.returnNotes).filter(Boolean))].join(' | '))
            + `<div class="rc-actions"><button class="btn btn-sm" onclick="showEventDetail('${e.first.eventId}')"><i data-lucide="eye"></i>Lihat Form</button></div>`
    }));
    return filterBar('events', { placeholder: 'Cari ID Form / nama event / peminjam / barang', years: yearOptions(events.map(e => e.model.returnDate)) })
        + rcList(cards, 'Belum ada riwayat event.');
}

// ======================================================================
// LOGIN & MULAI APLIKASI
// ======================================================================
// [Login] Akun bawaan (selalu bisa login di perangkat mana pun)
const DEFAULT_ACCOUNTS = [
    { id: 'u-staff', username: 'staff', password: 'staff123', name: 'Budi Santoso', role: 'staff' },
    { id: 'u-admin', username: 'admin', password: 'admin123', name: 'Sari Wijaya', role: 'admin' },
    { id: 'u-mgr', username: 'manajemen', password: 'manajemen123', name: 'Hendra Kusuma', role: 'manajemen' }
];

// [Login] Cocokkan username dan password; akun tersimpan dulu, lalu akun bawaan (titik integrasi backend)
async function authenticateUser(username, password) {
    const db = getDB();
    let user = db.users.find(u => u.username === username && u.password === password);
    if (!user) user = DEFAULT_ACCOUNTS.find(u => u.username === username && u.password === password);
    return user || null;
}

// [Login] Tampilkan pesan error di atas form (dibaca screen reader lewat role="alert")
function showLoginError(msg, invalidIds) {
    const box = document.getElementById('login-error');
    box.textContent = msg;
    box.classList.remove('hidden');
    ['login-username', 'login-password'].forEach(id =>
        document.getElementById(id).setAttribute('aria-invalid', (invalidIds || []).includes(id) ? 'true' : 'false'));
}

// [Login] Hapus pesan error dan tanda kolom salah
function clearLoginError() {
    const box = document.getElementById('login-error');
    if (box) { box.textContent = ''; box.classList.add('hidden'); }
    ['login-username', 'login-password'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.removeAttribute('aria-invalid');
    });
}

// [Login] Proses login: validasi kolom wajib, cek akun, lalu masuk ke aplikasi
async function doLogin(e) {
    e.preventDefault();
    const usernameEl = document.getElementById('login-username');
    const passwordEl = document.getElementById('login-password');
    const submitBtn = document.getElementById('login-submit');
    const username = usernameEl.value.trim();
    const password = passwordEl.value;
    const missing = [];
    if (!username) missing.push('login-username');
    if (!password) missing.push('login-password');
    if (missing.length) {
        showLoginError(missing.length === 2 ? 'Username dan password wajib diisi.'
            : (missing[0] === 'login-username' ? 'Username wajib diisi.' : 'Password wajib diisi.'), missing);
        document.getElementById(missing[0]).focus();
        return;
    }
    clearLoginError();
    submitBtn.disabled = true;
    try {
        const user = await authenticateUser(username, password);
        if (!user) {
            showLoginError('Username atau password salah.', ['login-username', 'login-password']);
            passwordEl.select();
            return;
        }
        setSession(user);
        enterApp();
    } catch (err) {
        console.error('Login gagal', err);
        showLoginError('Login gagal diproses. Periksa koneksi lalu coba lagi.');
    } finally {
        submitBtn.disabled = false;
    }
}

// [Login] Proses logout
function doLogout() {
    clearSession();
    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('login-form').reset();
}

// [Login › Aplikasi] Interval cek notifikasi baru
const NOTIFICATION_POLL_MS = 5000;
// [Login › Aplikasi] Timer notifikasi
let notificationTimer = null;
// [Login › Aplikasi] Timer penyegar Dashboard
let dashboardTimer = null;

// [Login › Aplikasi] Tampilkan aplikasi setelah login
function enterApp() {
    const u = currentUser();
    injectBell();
    checkDue();
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-layout').classList.remove('hidden');
    document.getElementById('user-display-name').textContent = u.name;
    document.getElementById('user-display-role').textContent = u.role;
    currentPage = 'dashboard';
    refreshBell();
    notifSeen.clear();
    pollNotifications(true);
    if (!notificationTimer) {
        notificationTimer = setInterval(() => {
            if (!currentUser()) return;
            checkDue();
            pollNotifications(false);
            refreshBell();
        }, NOTIFICATION_POLL_MS);
    }

    if (!dashboardTimer) {
        dashboardTimer = setInterval(() => { if (currentUser() && currentPage === 'dashboard') renderPage('dashboard'); }, 60000);
    }
    navigateTo('dashboard');
}

// [Login › Topbar] Jam berjalan
function updateClock() {
    const el = document.getElementById('live-clock');
    if (el) el.textContent = new Date().toLocaleString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// [Login › Topbar] Ganti ikon tema dengan aman (Lucide mengubah <i> jadi <svg>, jadi ikon dibuat ulang)
function setThemeIcon(name) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.innerHTML = '<i data-lucide="' + name + '"></i>';
    if (window.lucide) lucide.createIcons();
}

// [Login › Topbar] Terapkan tema tersimpan
function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('gudangkita_theme'); } catch (e) { }
    if (saved === 'dark') {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        setThemeIcon('sun');
    }
}

// [Login › Topbar] Ganti tema terang/gelap
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode', !isDark);
    try { localStorage.setItem('gudangkita_theme', isDark ? 'dark' : 'light'); } catch (e) { }
    setThemeIcon(isDark ? 'sun' : 'moon');
}

// [Aplikasi] Inisialisasi saat halaman dimuat (sesi, tema, login/aplikasi)
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    try { initTheme(); } catch (e) { console.error('initTheme gagal', e); }

    document.getElementById('login-form').addEventListener('submit', doLogin);
    document.getElementById('logout-btn').addEventListener('click', doLogout);
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
    document.getElementById('mobile-toggle-open').addEventListener('click', () => document.getElementById('sidebar').classList.add('open'));
    document.getElementById('mobile-toggle-close').addEventListener('click', () => document.getElementById('sidebar').classList.remove('open'));

    setInterval(updateClock, 1000);
    updateClock();

    document.addEventListener('click', e => {
        const panel = document.getElementById('notif-panel');
        if (panel && !e.target.closest('.bell-wrap')) panel.classList.add('hidden');
    });
    window.addEventListener('storage', () => { pollNotifications(false); refreshBell(); });

    document.addEventListener('click', closeKebabs);
    document.addEventListener('scroll', closeKebabs, true);

    const session = getSession();
    if (session) enterApp();
});
