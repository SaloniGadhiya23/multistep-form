import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 1,
  data: {
    name: "",
    email: "",
    age: "",
    address: "",
    city: "",
  },
  submitted: false,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    nextStep: (state) => {
      state.currentStep += 1;
    },
    prevStep: (state) => {
      state.currentStep -= 1;
    },
    updateData: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    submitForm: (state) => {
      state.submitted = true;
    },
  },
});

export const { nextStep, prevStep, updateData, submitForm } = formSlice.actions;
export default formSlice.reducer;
