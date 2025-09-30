import { useState } from 'react'; //волшебный крючок React для запоминания информации
import { newsApi } from '../api/news'; //наш "магазин запросов" из предыдущего урока

export const AdminPanel = () => {
    //2 ящика, 1 - сообщ для пользователя, 2 - запоминает идет ли загрузка
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Обработчик нажатия на кнопку, самая важная функция
  const handleFetchNews = async () => {
     // Когда нажимаем кнопку:
    setIsLoading(true);//Говорим началась загрузка
    setMessage('Запрос отправляется...');// Показываем сообщение

    try {
      // Вызываем нашу функцию из API слоя
      await newsApi.fetchNews();//вызываем функцию для сбора новостей
      setMessage('✅ Успех! Новости получены.'); // Если получилось
    } catch (error: any) {
      // // Если что-то пошло не так: Обрабатываем ошибку (например, нет прав или не авторизован)
      console.error('Ошибка при получении новостей:', error);
      setMessage(`❌ Ошибка: ${error.response?.data?.error || error.message}`);// Показываем пользователю
    } finally {
      setIsLoading(false);// ВСЕГДА говорим "загрузка закончилась"
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Панель администратора</h1>
      <p>Здесь можно вручную запустить получение новостей.</p>

      {/* Вот она, кнопка из твоего задания! */}
      <button
        onClick={handleFetchNews}// При нажатии вызываем нашу функцию
        disabled={isLoading} // Блокируем кнопку на время загрузки
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 disabled:bg-gray-400"
      >
        {isLoading ? 'Загрузка...' : 'Получить новости'}
      </button>

      {/* Сообщение о результате */}
      {message && <p className="mt-4">{message}</p>}
    </div>
  );
};