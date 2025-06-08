import {SCAN_DATA} from '../constants'
import { QRCodeSVG } from 'qrcode.react'
export const ScanHistory = () => {
  const data = JSON.parse(localStorage.getItem(SCAN_DATA) || '[]'); // Исправлено здесь
  console.log(data);
  
 return (
    <div className="history-container">
      <h2 className="history-title">История сканирование QR-кодов</h2>
      
      {data.length === 0 ? (
        <p className="empty-message">Вы еще не сканировали QR-коды</p>
      ) : (
        <div className="qr-grid">
          {data.map((text, index) => (
            <div key={index} className="qr-card">
              <div className="qr-code-wrapper">
                <QRCodeSVG value={text} size={120} className="qr-code" />
              </div>
              <p className="qr-text">{text}</p>
              <div className="qr-actions">
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
