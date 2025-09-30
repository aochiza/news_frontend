import axios from 'axios'; //штука для разверт
//Создем сервис для работы с API
//центральный модуль для всех запросов к бэкенду.

// Базовый URL нашего API(все запросы отпр по адресу)
const API_BASE_URL = 'http://localhost:8080/api';

// Создаём экземпляр axios с настройками по умолчанию
//Создаём "умного почтальона" который знает куда носить письма
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Важный момент! Этот код будет добавлять токен к каждому запросу, если он есть
//// Это как сказать почтальону: "Перед каждым письмом проверяй карман на пропуск"
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken'); // Ищем пропуск в кармане
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;// Вешаем пропуск на шею
  }
  return config;
});