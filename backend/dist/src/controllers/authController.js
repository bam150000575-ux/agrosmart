import { registerUser, loginUser, getUserProfile, updateUserProfile } from '../services/authService.js';
import { sendResponse } from '../utils/response.js';
export const register = async (req, res) => {
    try {
        const { email, password, fullName, location } = req.body;
        if (!email || !password || !fullName) {
            return sendResponse(res, 400, false, 'Email, kata sandi, dan nama lengkap wajib diisi.');
        }
        const result = await registerUser({ email, password, fullName, location });
        sendResponse(res, 201, true, 'Registrasi berhasil. Selamat datang di AgroSmart!', result);
    }
    catch (error) {
        sendResponse(res, 400, false, error.message);
    }
};
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return sendResponse(res, 400, false, 'Email dan kata sandi wajib diisi.');
        }
        const result = await loginUser({ email, password });
        sendResponse(res, 200, true, 'Login berhasil.', result);
    }
    catch (error) {
        sendResponse(res, 401, false, error.message);
    }
};
export const getProfile = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return sendResponse(res, 401, false, 'Sesi tidak valid.');
        }
        const user = await getUserProfile(userId);
        sendResponse(res, 200, true, 'Profil berhasil dimuat.', user);
    }
    catch (error) {
        sendResponse(res, 404, false, error.message);
    }
};
export const updateProfile = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return sendResponse(res, 401, false, 'Sesi tidak valid.');
        }
        const { fullName, location, avatarUrl } = req.body;
        const updatedUser = await updateUserProfile(userId, { fullName, location, avatarUrl });
        sendResponse(res, 200, true, 'Profil berhasil diperbarui.', updatedUser);
    }
    catch (error) {
        sendResponse(res, 400, false, error.message);
    }
};
