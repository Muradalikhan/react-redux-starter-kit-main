import React from "react";
import { Box, Dialog, Stack, Typography } from "@mui/material";
import { ContainedButton } from "@/common";

export default function LogoutConfirmModal({
  open,
  onClose,
  maxWidth,
  onConfirm
}: {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  maxWidth: "xs" | "sm" | "md" | "lg" | "xl";
}) {
  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth={maxWidth}
        fullWidth
        sx={{
          background: "rgba(97, 101, 106, 0.8)",
          ".MuiDialog-paper": {
            padding: "1.7rem",
            "::-webkit-scrollbar": { width: "0" }
          },
          div: {
            borderRadius: "10px"
          }
        }}
      >
        <Box>
          <Box my={2}>
            <Typography fontSize={20} noWrap fontWeight={500}>
              Logout
            </Typography>
            <Typography fontSize={15} color={"#8C8E9C"} fontWeight={400}>
              Are you sure you want to logout?
            </Typography>
          </Box>
          <Stack spacing={2} direction={"row"} pt={3}>
            <ContainedButton
              title="Cancel"
              size="large"
              onClick={onClose}
              sx={{
                border: "1px solid #E6E6E9",
                flex: "1",
                color: "black",
                boxShadow:
                  "0px 1px 3px 0px rgba(16, 24, 32, 0.05), 0px 23px 44px 0px rgba(16, 24, 32, 0.05)"
              }}
              variant="outlined"
              color="inherit"
            />
            <ContainedButton
              size="large"
              title={"Confirm"}
              color={"error"}
              onClick={onConfirm}
              sx={{ flex: 1, color: "#FFFFFF" }}
            />
          </Stack>
        </Box>
      </Dialog>
    </React.Fragment>
  );
}
