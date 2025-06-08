import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import s from'./qrCodeGenerator.module.css'

import { GENERATE_DATA } from "../../constants";
export const QrCodeGenerator = () => {
  const [value, setValue] = useState("");// начальное состояние строки ввода
  const [result, setResult] = useState(''); // начальный результат qr-code

  const onClickHandler = () => {// при нажатии на кнопку сотри поле ввода и передай значение которое введено 
    const prevData =  JSON.parse(localStorage.getItem(GENERATE_DATA) || '[]')// Достаём предыдущие отсканированные данные из localStorage  Получаем текущее значение из localStorage по ключу GENERATE_DATA
        // Если данных нет (`localStorage.getItem` вернёт `null`), используем пустой массив `[]`
        localStorage.setItem(GENERATE_DATA,  // Записываем в localStorage новые данные:  // 1. Берем старые данные (`...prevData`) Добавляем новое значение (value - текущее значение из поля ввода)
         JSON.stringify([...prevData, value])   // 3. Преобразуем массив в строку (`JSON.stringify`)
        )
    setResult(value)
    setValue("");
  };

  const onChangeHandler = (event) => { // отслеживает ввод данных
    setValue(event.target.value);
    setResult('') // при начале записи скрываем qr-code
  };


  return (
    <div className={s.container}>
      
      <input
       type="text" 
       value={value} 
       onChange={onChangeHandler} 
       placeholder="Введите текст..."
       className={s.input} />  {/*  onChange вызывется каждый раз при изменении input  */}
      <button type="button" onClick={onClickHandler} className={s.button}>
        Сгенерировать QR
      </button>
      {result !== "" && (<div className={s.qrWrapper}> <QRCodeSVG value={result} size={200}/> </div> )}  {/* если поле ввода не пустое покажи qr-code size размер qr-code */}
    </div>
  );
};
