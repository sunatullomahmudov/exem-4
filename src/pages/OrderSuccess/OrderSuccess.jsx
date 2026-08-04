import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <Box className="w-full bg-white py-20 px-5 text-center">
      <Box className="max-w-[620px] mx-auto flex flex-col items-center">
        <Box className="w-[70px] h-[70px] rounded-full border-2 border-[#0A61DE] flex items-center justify-center mb-6">
          <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
            <path
              d="M2 12L11 21L28 2"
              stroke="#0A61DE"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Box>

        <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 500 }}>
          Ваш заказ успешно оформлен!
        </Typography>

        <Typography sx={{ color: "#8A8A8A", mt: 2, lineHeight: 1.8 }}>
          В ближайшее время мы свяжемся с вами для уточнения деталей заказа.
        </Typography>

        <Button
          onClick={() => navigate("/")}
          variant="contained"
          sx={{
            mt: 5,
            px: 6,
            py: 1.5,
            borderRadius: "6px",
            fontWeight: 700,
            backgroundColor: "#0A61DE",
            "&:hover": { backgroundColor: "#084FB5" },
          }}
        >
          НА ГЛАВНУЮ
        </Button>
      </Box>
    </Box>
  );
}
