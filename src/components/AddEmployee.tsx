import { Form, ErrorMessage, Field, Formik } from "formik"
import React from "react"
import * as yup from 'yup'
import { EmployeeDetails } from "../types/details"
const AddEmployee: React.FC = () => {
    const schema = yup.object({
        fullname: yup.string().required('Fullname is required')
    })
    const handleSubmit = () => {
        console.log('test')
    }
    return (
        <React.Fragment>
            <div className="p-6">
                <Formik<EmployeeDetails> initialValues={{ fullname: "" }} validationSchema={schema} onSubmit={handleSubmit}>
                    <Form className="max-w-md mx-auto p-6 border rounded-lg shadow">
                        <div>
                            <label htmlFor="fullname">
                                Fullname:
                            </label>
                            <Field className="border p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition rounded"
                                name="fullname"
                            ></Field>
                            <ErrorMessage className="text-red-700"
                                component="div"
                                name="fullname"></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="">
                                Fullname:
                            </label>
                            <Field className="border p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition rounded"
                                name="fullname"
                            ></Field>
                            <ErrorMessage className="text-red-700"
                                component="div"
                                name="fullname"></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="">
                                Fullname:
                            </label>
                            <Field className="border p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition rounded"
                                name="fullname"
                            ></Field>
                            <ErrorMessage className="text-red-700"
                                component="div"
                                name="fullname"></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="">
                                Fullname:
                            </label>
                            <Field className="border p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition rounded"
                                name="fullname"
                            ></Field>
                            <ErrorMessage className="text-red-700"
                                component="div"
                                name="fullname"></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="">
                                Fullname:
                            </label>
                            <Field className="border p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition rounded"
                                name="fullname"
                            ></Field>
                            <ErrorMessage className="text-red-700"
                                component="div"
                                name="fullname"></ErrorMessage>
                        </div>
                        <button className="bg-blue-400 rounded border border-black-400 px-2 py-2 mt-3" type="submit" >Submit</button>
                    </Form>
                </Formik>
            </div>
        </React.Fragment>
    )
}

export default AddEmployee