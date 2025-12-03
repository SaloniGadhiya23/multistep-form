import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { nextStep, prevStep, updateData } from "../features/formSlice";

const schema = Yup.object({
  age: Yup.number().required("Required"),
  address: Yup.string().required("Required"),
});

export default function Step2() {
  const dispatch = useDispatch();
  const { age, address } = useSelector((s) => s.form.data);

  return (
    <Formik
      initialValues={{ age, address }}
      validationSchema={schema}
      onSubmit={(values) => {
        dispatch(updateData(values));
        dispatch(nextStep());
      }}
    >
      {({ errors, touched }) => (
        <Form className="form-step">
          <h2>Contact Info</h2>

          <label>Age</label>
          <Field name="age" />
          {errors.age && touched.age && <p className="error">{errors.age}</p>}

          <label>Address</label>
          <Field name="address" />
          {errors.address && touched.address && <p className="error">{errors.address}</p>}

          <div className="btn-group">
            <button onClick={() => dispatch(prevStep())} type="button">Back</button>
            <button type="submit" className="btn-next">Next</button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
