"use client";
import React, { useState } from "react";
import {
  AppBar,
  Box,
  Divider,
  Paper,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import { grey } from "@mui/material/colors";

import { dailyDua } from "../data/dailyDua";
import DuaCard from "./DuaCard";
import { namazDua } from "@/data/NamazDua";
import { specialDua } from "@/data/specialDua";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && (
        <Box p={3}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

export default function Home() {
  const [value, setValue] = useState(0);

  const [dialogData, setdialogData] = useState({
    title: "",
    ar: "",
    bn: "",
    bnFn: "",
    desc: "",
  });

  const [open, setOpen] = React.useState(false);

  const isTitleBnFn = true;
  const isTitleBn = false;
  const isTitleAr = true;

  const isDialogBnFn = true;
  const isDialogBn = true;
  const isDialogAr = true;
  const isDialogDesc = true;

  // const isTitleBnFn =
  //   window.localStorage.getItem("title-bnFn") == "true" ? true : false;
  // const isTitleBn =
  //   window.localStorage.getItem("title-bn") == "true" ? true : false;
  // const isTitleAr =
  //   window.localStorage.getItem("title-ar") == "true" ? true : false;

  // const isDialogBnFn =
  //   window.localStorage.getItem("dialog-bnFn") == "true" ? true : false;
  // const isDialogBn =
  //   window.localStorage.getItem("dialog-bn") == "true" ? true : false;
  // const isDialogAr =
  //   window.localStorage.getItem("dialog-ar") == "true" ? true : false;
  // const isDialogDesc =
  //   window.localStorage.getItem("dialog-desc") == "true" ? true : false;

  const handleClickOpen = (duaData) => {
    setOpen(true);
    setdialogData(duaData);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // const handleCheckboxChange = (event) => {
  //   localStorage.setItem(event.target.name, event.target.checked);
  // };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // const getLocalStorageItemValue = (itemName) => {
  //   return localStorage.getItem(itemName) == "true" ? true : false;
  // };

  return (
    <Box
      sx={{
        ".MuiTabPanel-root": { m: 0, p: 0 },
        ".MuiBox-root": { m: 0, p: 0 },
      }}
    >
      <AppBar position="fixed" sx={{ bgcolor: grey[50], color: grey[800] }}>
        <Toolbar sx={{ m: 0, p: 0 }}>
          <Box sx={{ width: "100%" }}>
            <Typography
              sx={{
                mt: 2,
                ml: 3,
                fontFamily: "'Noto Serif Bengali', serif",
                fontSize: "1.3rem",
                fontWeight: 500,
              }}
            >
              দো‘আ এবং যিক্‌র
            </Typography>

            <Tabs
              value={value}
              onChange={handleChange}
              textColor="inherit"
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab
                label="সালাত"
                sx={{
                  fontFamily: "'Noto Serif Bengali', serif",
                  fontSize: "1rem",
                  m: 0,
                  p: 0,
                }}
              />
              <Tab
                label="প্রাত্যহিক"
                sx={{
                  fontFamily: "'Noto Serif Bengali', serif",
                  fontSize: "1rem",
                }}
              />
              <Tab
                label="যিক্‌র"
                sx={{
                  fontFamily: "'Noto Serif Bengali', serif",
                  fontSize: "1rem",
                }}
              />
              <Tab
                label="বিশেষ"
                sx={{
                  fontFamily: "'Noto Serif Bengali', serif",
                  fontSize: "1rem",
                }}
              />
              {/* <Tab
                label="সেটিংস"
                sx={{
                  fontFamily: "'Noto Serif Bengali', serif",
                  fontSize: "1rem",
                }}
              /> */}
            </Tabs>
          </Box>
        </Toolbar>
      </AppBar>

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        slots={{ transition: Transition }}
      >
        <AppBar
          sx={{ position: "relative", bgcolor: grey[50], color: grey[800] }}
        >
          <Toolbar>
            <Typography
              sx={{
                mr: 2,
                flex: 1,
                fontSize: "1.2rem",
                py: 1.5,
                fontFamily: "'Noto Serif Bengali', serif",
                fontWeight: 700,
              }}
              component="div"
            >
              {dialogData.title}
            </Typography>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Box sx={{ mx: 2, my: 2 }}>
          {isDialogAr && (
            <Box sx={{ mt: 2 }}>
              <Typography
                textAlign="right"
                sx={{
                  fontSize: "2rem",
                  fontFamily: "'Amiri', serif",
                  color: "warning.dark",
                  fontWeight: 500,
                  mr: 1,
                }}
              >
                {dialogData.ar}
              </Typography>
            </Box>
          )}

          {isDialogBnFn && (
            <Box sx={{ mt: 3 }}>
              <Typography
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.3,
                  fontFamily: "'Noto Serif Bengali', serif",
                }}
              >
                উচ্চারণ: {dialogData.bnFn}
              </Typography>
            </Box>
          )}

          {isDialogBn && (
            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{
                  fontSize: "1.1rem",
                  lineHeight: 1.3,
                  fontFamily: "'Noto Serif Bengali', serif",
                }}
              >
                অর্থ: {dialogData.bn}
              </Typography>
            </Box>
          )}

          {isDialogDesc && (
            <Box sx={{ mt: 2 }}>
              <Divider sx={{ mb: 2, mt: 2, opacity: 0.8 }} />
              <Typography
                sx={{
                  fontSize: "1rem",
                  lineHeight: 1.3,
                  fontFamily: "'Noto Serif Bengali', serif",
                  whiteSpace: "pre-line",
                }}
              >
                {dialogData.desc}
              </Typography>
            </Box>
          )}
        </Box>
      </Dialog>

      <Toolbar sx={{ height: 95 }} />
      <Box>
        <TabPanel value={value} index={0}>
          <DuaCard
            dusList={dailyDua}
            handleClickOpen={handleClickOpen}
            isTitleAr={isTitleAr}
            isTitleBnFn={isTitleBnFn}
            isTitleBn={isTitleBn}
          />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <DuaCard
            dusList={namazDua}
            handleClickOpen={handleClickOpen}
            isTitleAr={isTitleAr}
            isTitleBnFn={isTitleBnFn}
            isTitleBn={isTitleBn}
          />
        </TabPanel>
        <TabPanel value={value} index={2}>
          You are viewing Tab Three content.
        </TabPanel>
        <TabPanel value={value} index={3}>
          <DuaCard
            dusList={specialDua}
            handleClickOpen={handleClickOpen}
            isTitleAr={isTitleAr}
            isTitleBnFn={isTitleBnFn}
            isTitleBn={isTitleBn}
          />
        </TabPanel>
        {/* <TabPanel value={value} index={3}>
          <Typography sx={{ mx: 4, mb: 1, mt: 2, fontWeight: 700 }}>
            দুআ কার্ড
          </Typography>
          <FormGroup sx={{ mx: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  name="title-ar"
                  // checked={getLocalStorageItemValue("title-ar")}
                  onChange={handleCheckboxChange}
                />
              }
              label="আরবি"
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="title-bn"
                  onChange={handleCheckboxChange}
                  // checked={getLocalStorageItemValue("title-bn")}
                />
              }
              label="অর্থ"
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="title-bnFn"
                  onChange={handleCheckboxChange}
                  // checked={isTitleBnFn}
                />
              }
              label="উচ্চারণ"
            />
          </FormGroup>

          <Typography sx={{ mx: 4, mb: 1, mt: 5, fontWeight: 700 }}>
            দুআ বিস্তারিত
          </Typography>

          <FormGroup sx={{ mx: 4 }}>
            <FormControlLabel
              control={
                <Checkbox
                  name="dialog-ar"
                  onChange={handleCheckboxChange}
                  // checked={getLocalStorageItemValue("dialog-ar")}
                />
              }
              label="আরবি"
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="dialog-bn"
                  onChange={handleCheckboxChange}
                  // checked={getLocalStorageItemValue("dialog-bn")}
                />
              }
              label="অর্থ"
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="dialog-bnFn"
                  onChange={handleCheckboxChange}
                  // checked={getLocalStorageItemValue("dialog-bnFn")}
                />
              }
              label="উচ্চারণ"
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="dialog-desc"
                  onChange={handleCheckboxChange}
                  // checked={getLocalStorageItemValue("dialog-desc")}
                />
              }
              label="বর্ণনা"
            />
          </FormGroup>
        </TabPanel> */}
      </Box>
    </Box>
  );
}
