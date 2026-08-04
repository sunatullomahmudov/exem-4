import { useState } from "react";
import image1 from "../src/assets/Group 42.png";
import image2 from "../src/assets/Group 66.png";
import Drawer from "./Drawer";
import { Outlet, useNavigate, useLocation } from "react-router"; // Импортируем хук перехода
import { Typography } from "@mui/material";
import Logout from "./Logout";
import Footer from "./Footer";
 import cart from "../src/assets/cart.svg"
import HomeIcon from "@mui/icons-material/Home";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentIcon from "@mui/icons-material/Payment";
import PermPhoneMsgIcon from "@mui/icons-material/PermPhoneMsg";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";

export default function Layout() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); // Инициализируем навигацию
  const location = useLocation();

  // Функция для плавного перехода без перезагрузки страницы
  const handleNavigation = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  // Проверка активной ссылки для нижнего мобильного меню
  const isActive = (path) => location.pathname === path;

  // Пункты нижнего мобильного меню (дублируют скрытое на мобильных верхнее меню)
  const mobileNavItems = [
    { label: "Главная", path: "/", icon: HomeIcon },
    { label: "Доставка", path: "/dostavka", icon: LocalShippingIcon },
    { label: "Оплата", path: "/payment", icon: PaymentIcon },
    { label: "Контакты", path: "/contacts", icon: ContactPhoneIcon },
  ];

  return (
    <>
      <header className="w-full">
        <div className="max-w-[1200px] mx-auto p-3 flex justify-between items-center">
          
          {/* Ссылка на главную */}
          <a href="/" onClick={(e) => handleNavigation(e, "/")}>
            <img src={image1} alt="" />
          </a>

          <div className="hidden lg:flex gap-10 items-center">
            
            {/* Ссылка на Доставку */}
            <a 
              href="/dostavka" 
              onClick={(e) => handleNavigation(e, "/dostavka")} 
              className="text-[#0A61DE] font-bold"
            >
              Доставка
            </a>

            {/* Ссылка на Оплату */}
            <a 
              href="/payment" 
              onClick={(e) => handleNavigation(e, "/payment")} 
              className="text-[#0A61DE] font-bold"
            >
              Оплата
            </a>

            {/* Ссылка на Контакты */}
            <a 
              href="/contacts" 
              onClick={(e) => handleNavigation(e, "/contacts")} 
              className="text-[#0A61DE] font-bold"
            >
              Контакты
            </a>

            <Logout />

            <Typography variant="h6">
              8-800-550-01-09
            </Typography>

          </div>

            <a href="/cart" onClick={(e) => handleNavigation(e, "/cart")}>
              <img className="" src={cart} alt="Корзина" />
            </a>
        </div>

        <div className="bg-[#EDEDED]">
          <div className="max-w-[1200px] mx-auto flex items-center gap-4 p-3">
            <Drawer />
            <input
              type="search"
              placeholder="Поиск..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 px-4 border border-gray-400 rounded-md bg-white"
            />
          </div>
        </div>
      </header>

      {/* pb-16 освобождает место снизу под мобильное меню, на десктопе отступ не нужен */}
      <div className="pb-16 lg:pb-0">
        <Outlet context={{ search }} />
      </div>

      <Footer />

      {/* Нижнее мобильное меню — видно только на экранах меньше lg */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
        <div className="flex items-stretch justify-between">
          {mobileNavItems.map(({ label, path, icon: Icon }) => {
            const active = isActive(path);
            return (
              <a
                key={path}
                href={path}
                onClick={(e) => handleNavigation(e, path)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] leading-none ${
                  active ? "text-[#0A61DE]" : "text-gray-500"
                }`}
              >
                <Icon fontSize="small" />
                {label}
              </a>
            );
          })}

          {/* Быстрый звонок */}
          <a
            href="tel:88005500109"
            className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] leading-none text-gray-500"
          >
            <PermPhoneMsgIcon fontSize="small" />
            Звонок
          </a>
        </div>
      </nav>
    </>
  );
}