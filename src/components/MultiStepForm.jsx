import React from "react";
import { useSelector } from "react-redux";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import SuccessMessage from "./SuccessMessage";
import ProgressBar from "./ProgressBar";

export default function MultiStepForm() {
  const { currentStep, submitted } = useSelector((s) => s.form);

  if (submitted) return <SuccessMessage />;

  return (
    <div className="container">
      <h1 className="title">Multi Step Form</h1>

      <ProgressBar step={currentStep} />

      {currentStep === 1 && <Step1 />}
      {currentStep === 2 && <Step2 />}
      {currentStep === 3 && <Step3 />}
    </div>
  );
}
