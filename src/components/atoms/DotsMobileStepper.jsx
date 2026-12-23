import * as React from "react";
import { useTheme } from "@mui/material/styles";
import MobileStepper from "@mui/material/MobileStepper";
import Button from "@mui/material/Button";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

export default function DotsMobileStepper({ data = [], activeStep = 0, onStepChange = () => {} }) {
  const theme = useTheme();
  const steps = data.length;

  if (steps === 0) {
    return <p className="empty-transactions">Belum ada data untuk ditampilkan.</p>;
  }

  return (
    <div className="finebank-stepper">
      <div className="finebank-stepper-content">
        <span className="finebank-stepper-count">
          {activeStep + 1} / {steps}
        </span>
        <strong>{data[activeStep]}</strong>
      </div>

      <MobileStepper
        variant="dots"
        steps={steps}
        position="static"
        activeStep={activeStep}
        sx={{
          width: "100%",
          background: "transparent",
          padding: "12px 0 0",
          "& .MuiMobileStepper-dot": {
            backgroundColor: "rgba(255,255,255,0.38)",
          },
          "& .MuiMobileStepper-dotActive": {
            backgroundColor: "#8ee8c2",
          },
          "& .MuiButton-root": {
            color: "rgba(255,255,255,0.92)",
            textTransform: "none",
            fontWeight: 600,
          },
          "& .Mui-disabled": {
            color: "rgba(255,255,255,0.35)",
          },
        }}
        nextButton={
          <Button
            size="small"
            onClick={() => onStepChange(Math.min(activeStep + 1, steps - 1))}
            disabled={activeStep === steps - 1}
          >
            Next
            {theme.direction === "rtl" ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
          </Button>
        }
        backButton={
          <Button
            size="small"
            onClick={() => onStepChange(Math.max(activeStep - 1, 0))}
            disabled={activeStep === 0}
          >
            {theme.direction === "rtl" ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
            Back
          </Button>
        }
      />
    </div>
  );
}
