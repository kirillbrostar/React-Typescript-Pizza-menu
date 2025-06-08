import { Navigation } from "./components/Navigation/Navigigation";
import { QrCodeGenerator } from "./components/Generate/QrCodeGenerator";
import { QrCodeScanner } from "./components/Scan/QrCodeScanner";
import { Routes, Route } from "react-router-dom";
import { GenerateHistory } from "./components/Generate/GenerateHistory";
import { ScanHistory } from "./components/ScanHistory";

export const Layout = () => {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/generate" element={<QrCodeGenerator />} />
        {/* при открытии ссылки генерации она ее отрисует и навигация будет видна */}
        <Route path="/scan" element={<QrCodeScanner />} />
        <Route path="/scanHistory" element={<ScanHistory />} />
        <Route path="/generateHistory" element={<GenerateHistory />} />
      </Routes>
    </div>
  );
};
