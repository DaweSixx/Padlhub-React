import React, { useEffect, useRef } from 'react';

const ScheduleWidget = () => {
  const widgetRef = useRef(null);

  useEffect(() => {
    // Создаем элемент скрипта для динамической загрузки виджета Padlhub
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}/storage/v1/object/public/widgets/e228b563-e5bd-42ec-8742-3cd0069ae9f8.js`;
    script.async = true;

    // Важно: перенеси сам файл виджета в папку public/storage/v1/object/public/widgets/...
    // или укажи полный URL (например, https://padlhub.ru/...) если он развернут на удаленном сервере.

    if (widgetRef.current) {
      widgetRef.current.appendChild(script);
    }

    return () => {
      // Очистка при размонтировании компонента
      if (widgetRef.current) {
        widgetRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="t123">
      <div className="t-container_100">
        <div className="t-width t-width_100" ref={widgetRef}>
          {/* Сюда JS-виджет Tilda/Padlhub автоматически встроит интерфейс расписания игр */}
        </div>
      </div>
    </div>
  );
};

export default ScheduleWidget;