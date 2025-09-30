// Ты зовешь своего "умного почтальона"
import { apiClient } from './client';

// Функция для твоего первого задания!
//создаем магазин запросов
export const newsApi = {
    //Теперь любой компонент может зайти в"магазин" и взять нужную функцию
    //fetchNews - название функции
  fetchNews: () => {
    // Делаем POST запрос на /news/fetch без тела (null)
    return apiClient.post('/news/fetch', null);
  },
};