import { Paper, Typography, Box } from "@mui/material";
import { grey } from "@mui/material/colors";
import React from "react";

function DuaCard({
  dusList,
  handleClickOpen,
  isTitleAr,
  isTitleBnFn,
  isTitleBn,
}) {
  return (
    <Box>
      {dusList.map((item, index) => (
        <Paper
          variant="outlined"
          onClick={() => handleClickOpen(item)}
          sx={{
            mx: 2,
            my: 1.5,
            py: 1.5,
            borderRadius: 1.5,
            bgcolor: grey[100],
          }}
          key={index}
        >
          <Typography
            sx={{
              px: 2,
              fontSize: "1.1rem",
              fontFamily: "'Noto Serif Bengali', serif",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            {item.title}
          </Typography>

          {isTitleAr && (
            <Typography
              textAlign="right"
              sx={{
                px: 2,
                mt: 1.6,
                fontSize: "1.5rem",
                fontWeight: 500,
                fontFamily: "'Amiri', serif",
                color: "warning.dark",
              }}
            >
              {item.ar}
            </Typography>
          )}

          {isTitleBnFn && (
            <Typography
              sx={{
                px: 2,
                mt: 1,
                fontSize: "1rem",
                lineHeight: 1.3,
                fontFamily: "'Noto Serif Bengali', serif",
                color: "text.primary",
              }}
            >
              উচ্চারণ: {item.bnFn}
            </Typography>
          )}

          {isTitleBn && (
            <Typography
              sx={{
                px: 2,
                mt: 1,
                fontSize: "1rem",
                lineHeight: 1.3,
                fontFamily: "'Noto Serif Bengali', serif",
                color: "text.primary",
              }}
            >
              অর্থ: {item.bn}
            </Typography>
          )}
        </Paper>
      ))}
    </Box>
  );
}

export default DuaCard;
