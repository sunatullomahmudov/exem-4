import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Box className="w-full bg-white py-20 px-5 text-center">
      <Box className="max-w-[620px] mx-auto flex flex-col items-center">
        <Box className="w-[70px] h-[70px] rounded-full border-2 border-[#0A61DE] flex items-center justify-center mb-6">
          <Typography sx={{ color: "#0A61DE", fontSize: 34, lineHeight: 1 }}>
            ×
          </Typography>
        </Box>

        <Typography sx={{ fontSize: 48, fontWeight: 500, lineHeight: 1 }}>
          404
        </Typography>

        <Typography sx={{ fontSize: 22, fontWeight: 700, mt: 2 }}>
          Ошибка
        </Typography>

        <Typography sx={{ color: "#8A8A8A", mt: 2, lineHeight: 1.8 }}>
          Возможно, вы попытались зайти на несуществующую или удалённую страницу.
          <br />
          Нам очень жаль, что вы не нашли страницу, которую искали. Попробуйте начать с главной.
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
