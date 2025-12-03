import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import { prevStep, updateData, submitForm } from "../features/formSlice";

export default function Step3() {
  const dispatch = useDispatch();
  const { city } = useSelector((s) => s.form.data);

  return (
    <Formik
      initialValues={{ city }}
      onSubmit={(values) => {
        dispatch(updateData(values));
        dispatch(submitForm());
      }}
    >
      <Form className="form-step">
        <h2>Final Details</h2>

        <label>City</label>
        <Field name="city" />

        <div className="btn-group">
          <button onClick={() => dispatch(prevStep())} type="button">Back</button>
          <button type="submit" className="btn-next">Submit</button>
        </div>
      </Form>
    </Formik>
  );
}
