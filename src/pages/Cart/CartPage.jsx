import { useState } from "react";
import { useNavigate } from "react-router";
import { Box, Typography, IconButton, InputBase, Select, MenuItem } from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import image1 from "../../assets/tele1.png";
import image2 from "../../assets/tele2.png";
import image3 from "../../assets/tele3.png";
import image4 from "../../assets/tele4.png";
import image5 from "../../assets/tele5.png";

const initialItems = [
  { id: 1, title: "Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3", price: 1345, qty: 2, image: image1 },
  { id: 2, title: "Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3", price: 1345, qty: 1, image: image2 },
  { id: 3, title: "Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3", price: 1345, qty: 1, image: image3 },
  { id: 4, title: "Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3", price: 1345, qty: 2, image: image4 },
  { id: 5, title: "Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3", price: 1345, qty: 1, image: image5 },
];

const cities = ["Иркутск", "Ангарск", "Смоленск", "Волгоград"];

function formatPrice(n) {
  return `${n.toLocaleString("ru-RU")} ₽`;
}

export default function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState(initialItems);
  const [showCityModal, setShowCityModal] = useState(false);
  const [city, setCity] = useState("Иркутск");
  const [pendingCity, setPendingCity] = useState("Иркутск");
  const [form, setForm] = useState({ name: "", phone: "", email: "", warehouse: "" });

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  const updateQty = (id, qty) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const openCityModal = (e) => {
    e.preventDefault();
    setPendingCity(city);
    setShowCityModal(true);
  };

  const confirmCity = () => {
    setCity(pendingCity);
    setShowCityModal(false);
    navigate("/order-success");
  };

  return (
    <Box className="w-full bg-white py-8 px-4 relative">
      <Box className="max-w-[1200px] mx-auto">
        <Typography className="!text-gray-400 !text-sm !mb-4">
          Главная <span className="mx-1">•</span> Корзина
        </Typography>

        <Box className="flex items-center justify-between mb-6">
          <Typography sx={{ fontSize: { xs: 32, md: 44 }, fontWeight: 500 }}>Корзина</Typography>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-gray-500 text-sm hover:text-[#0A61DE] transition-colors"
            >
              Очистить корзину
            </button>
          )}
        </Box>

        <Box className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          <Box className="flex flex-col gap-4">
            {items.length === 0 && (
              <Typography className="!text-gray-400">Ваша корзина пуста.</Typography>
            )}

            {items.map((item) => (
              <Box
                key={item.id}
                className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 shadow-sm relative"
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-20 h-16 object-cover rounded-lg flex-shrink-0"
                />

                <Box className="flex-1 min-w-0">
                  <Typography className="!text-sm !text-gray-700 !mb-2">{item.title}</Typography>
                  <Typography className="!text-sm !text-gray-500">
                    {formatPrice(item.price)}/шт.
                  </Typography>
                </Box>

                <Box className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <IconButton
                    size="small"
                    className="!rounded-none"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <InputBase
                    value={item.qty}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      updateQty(item.id, Number.isNaN(v) ? 1 : v);
                    }}
                    inputProps={{ inputMode: "numeric", className: "text-center text-sm w-10" }}
                    className="border-x border-gray-200 h-[34px]"
                  />
                  <IconButton
                    size="small"
                    className="!rounded-none"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Typography className="!font-bold !text-[#0A61DE] !w-[90px] !text-right hidden sm:block">
                  Итого: {formatPrice(item.qty * item.price)}
                </Typography>

                <IconButton
                  size="small"
                  onClick={() => removeItem(item.id)}
                  className="!absolute !top-2 !right-2 sm:!static"
                  aria-label="Удалить товар"
                >
                  <CloseIcon fontSize="small" className="!text-red-400" />
                </IconButton>
              </Box>
            ))}
          </Box>

          <Box className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
            <Typography sx={{ fontSize: 22, fontWeight: 700, textAlign: "center", mb: 3 }}>
              Оформление заказа
            </Typography>

            <Box className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Имя *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="h-12 px-4 border border-gray-300 rounded-md w-full"
              />
              <input
                type="tel"
                placeholder="Номер телефона *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="h-12 px-4 border border-gray-300 rounded-md w-full"
              />
              <input
                type="email"
                placeholder="Почта"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="h-12 px-4 border border-gray-300 rounded-md w-full"
              />
              <Select
                displayEmpty
                value={form.warehouse}
                onChange={(e) => setForm({ ...form, warehouse: e.target.value })}
                className="!h-12 !rounded-md"
                renderValue={(v) => (v ? v : <span className="text-gray-400">Выберите склад</span>)}
              >
                <MenuItem value="Центральный склад">Центральный склад</MenuItem>
                <MenuItem value="Склад на Трактовой">Склад на Трактовой</MenuItem>
              </Select>
            </Box>

            <Box className="flex items-center justify-between mt-5">
              <Typography className="!text-gray-500">{totalItems} товаров</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: 20 }}>{formatPrice(totalPrice)}</Typography>
            </Box>

            <button
              onClick={openCityModal}
              disabled={items.length === 0}
              className="w-full h-12 mt-4 rounded-md bg-[#0A61DE] hover:bg-[#084FB5] disabled:opacity-50 text-white font-bold tracking-wide transition-colors"
            >
              ОФОРМИТЬ ЗАКАЗ
            </button>

            <Typography className="!text-[11px] !text-gray-400 !mt-3 !leading-relaxed">
              Нажимая кнопку "оформить заказ", вы автоматически соглашаетесь с{" "}
              <a href="/privacy" className="text-[#0A61DE] underline">
                политикой обработки персональных данных
              </a>{" "}
              и предоставляете{" "}
              <a href="#" className="text-[#0A61DE] underline">
                согласие
              </a>{" "}
              на обработку ваших персональных данных
            </Typography>
          </Box>
        </Box>
      </Box>

      {showCityModal && (
        <Box className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center px-4">
          <Box className="bg-white rounded-xl w-full max-w-[380px] p-6 relative">
            <IconButton
              size="small"
              onClick={() => setShowCityModal(false)}
              className="!absolute !top-4 !right-4"
              aria-label="Закрыть"
            >
              <CloseIcon fontSize="small" />
            </IconButton>

            <Typography sx={{ fontWeight: 700, fontSize: 18, mb: 2 }}>
              Перед заказом выберите город
            </Typography>
            <Box className="border-t border-gray-200 mb-2" />

            <Box className="flex flex-col">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setPendingCity(c)}
                  className={`text-left py-3 px-2 rounded-md transition-colors ${
                    pendingCity === c ? "bg-gray-100 font-medium" : "hover:bg-gray-50"
                  }`}
                >
                  {c}
                </button>
              ))}
            </Box>

            <button
              onClick={confirmCity}
              className="w-full h-12 mt-4 rounded-md bg-[#0A61DE] hover:bg-[#084FB5] text-white font-bold tracking-wide transition-colors"
            >
              ПРОДОЛЖИТЬ
            </button>
          </Box>
        </Box>
      )}
    </Box>
  );
}
