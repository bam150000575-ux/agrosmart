// AgroSmart Local Synchronization Service (Replaces legacy Firebase service with MySQL API sync)
import axiosClient from '../api/axiosClient';

const STORAGE_KEYS = {
  USER: 'agrosmart_user',
  TOKEN: 'agrosmart_token',
  HISTORY: 'agrosmart_analysis_history',
};

export const getStoredUser = () => {
  const local = localStorage.getItem(STORAGE_KEYS.USER);
  return local ? JSON.parse(local) : null;
};

export const saveUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  return user;
};

export const getStoredHistory = async () => {
  try {
    const response = await axiosClient.get('/ai/history');
    if (response.data?.success) {
      return response.data.data;
    }
  } catch (err) {
    // Fallback local storage
  }
  const local = localStorage.getItem(STORAGE_KEYS.HISTORY);
  return local ? JSON.parse(local) : [];
};

export const addHistoryLog = async (log) => {
  const history = await getStoredHistory();
  const newHistory = [log, ...history];
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(newHistory));
  return newHistory;
};

export default {
  getStoredUser,
  saveUser,
  getStoredHistory,
  addHistoryLog
};
