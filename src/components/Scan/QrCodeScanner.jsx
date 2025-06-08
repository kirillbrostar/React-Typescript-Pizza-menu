import { Scanner } from "@yudiel/react-qr-scanner";
import { useState } from "react";
import s from'./qrCodeScanner.module.css'; // дописал module для разделение css файлов и в s теперь обьект с напиши css

import {SCAN_DATA} from '../../constants'


export const QrCodeScanner = () => { // Функция `scanHandler` вызывается каждый раз, когда сканер распознаёт QR-код
const [scanner, setScanner] = useState(null); // хук для получение и обновление полученных данных через сканер

  const scanHandler = (result) => { // функция для получение результата сканера
    setScanner(result[0].rawValue);  // `result[0].rawValue` - это распознанный текст из QR-кода
   const prevData =  JSON.parse(localStorage.getItem(SCAN_DATA) || '[]')// Достаём предыдущие отсканированные данные из localStorage  `SCAN_DATA` - ключ, под которым хранятся данные
   // Если данных нет (`localStorage.getItem` вернёт `null`), используем пустой массив `[]`
    localStorage.setItem(SCAN_DATA,  // Записываем в localStorage новые данные:  // 1. Берем старые данные (`...prevData`) // 2. Добавляем новое значение (`result[0].rawValue`)
     JSON.stringify([...prevData, result[0].rawValue])   // 3. Преобразуем массив в строку (`JSON.stringify`)
    )
  };



  return (
    <div className={s.container}>  {/*достаем наши свойства css s.container*/}
      <Scanner // достаем сканер 
        onScan={scanHandler}
        components={{
          audio: false, // отключаем звук при сканировании 
          finder: false, // отключаем рамки при сканировании
           }}
             styles={{ 
              container:{width:500,height:500}  // приминяем стили для размера сканера 
           }}
     />
      <p className={s.result}>{scanner}</p>  {/* выводим результат сканера  */}
    </div>
  );
};
