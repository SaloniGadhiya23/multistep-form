import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { nextStep, updateData } from "../features/formSlice";

const schema = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email().required("Required"),
});

export default function Step1() {
  const dispatch = useDispatch();
  const { name, email } = useSelector((s) => s.form.data);

  return (
    <Formik
      initialValues={{ name, email }}
      validationSchema={schema}
      onSubmit={(values) => {
        dispatch(updateData(values));
        dispatch(nextStep());
      }}
    >
      {({ errors, touched }) => (
        <Form className="form-step">
          <h2>Personal Info</h2>

          <label>Name</label>
          <Field name="name" />
          {errors.name && touched.name && <p className="error">{errors.name}</p>}

          <label>Email</label>
          <Field name="email" />
          {errors.email && touched.email && <p className="error">{errors.email}</p>}

          <button type="submit" className="btn-next">Next</button>
        </Form>
      )}
    </Formik>
  );
}
