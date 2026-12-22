// Berkas ini dibaca sebelum ConfigModule memuat .env, jadi .env dimuat di sini lebih dulu
import 'dotenv/config';

export const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-ganti-di-produksi';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
