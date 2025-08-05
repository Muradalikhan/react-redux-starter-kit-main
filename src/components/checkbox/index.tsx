import { JSX } from "react";
import { Checkbox as MUICheckbox, Stack, Typography } from "@mui/material";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckboxIcon from "@/assets/images/checkbox.png";
import CheckboxCheckedIcon from "@/assets/images/checkbox-checked.png";

interface Props {
  color?:
    | "default"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
  label?: string;
  checked?: boolean;
  radioButton?: boolean;
  onChange?: () => void;
}

const Checkbox = ({
  label,
  checked,
  onChange,
  radioButton
}: Props): JSX.Element => {
  return (
    <Stack direction="row" alignItems={"center"}>
      <MUICheckbox
        checked={checked}
        onChange={onChange}
        sx={{ padding: 0 }}
        icon={
          radioButton ? (
            <RadioButtonUncheckedIcon sx={{ color: "neutral.500" }} />
          ) : (
            <img src={CheckboxIcon} alt="" width={16} />
          )
        }
        checkedIcon={
          radioButton ? (
            <RadioButtonCheckedIcon sx={{ color: "#5263FF" }} />
          ) : (
            <img src={CheckboxCheckedIcon} alt="" width={16} />
          )
        }
      />
      <Typography
        variant="subtitle2"
        fontWeight={500}
        sx={{ ml: 1, fontSize: { lg: "14px", xs: "12px" } }}
      >
        {label}
      </Typography>
    </Stack>
  );
};

export default Checkbox;
