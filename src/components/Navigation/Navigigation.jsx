import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

export const Navigation = () => {
  // Массив с данными для навигации
  const navItems = [
    { to: "/generate", text: "Генерировать QR" },
    { to: "/scan", text: "Сканировать QR" },
    { to: "/scanHistory", text: "История сканирования" },
    { to: "/generateHistory", text: "История генерации" }
  ];

  return (
    <nav className={styles.navContainer}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => 
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
          end // Для точного совпадения пути
        >
          {item.text}
        </NavLink>
      ))}
    </nav>
  );
};