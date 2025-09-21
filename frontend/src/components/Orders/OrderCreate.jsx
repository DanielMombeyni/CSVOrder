import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import { useCreateOrderMutation } from "../../services/apiSlice";
import * as Yup from "yup";

const OrderCreateSchema = Yup.object().shape({
  file: Yup.mixed()
    .required("A file is required")
    .test("fileType", "Only CSV files are allowed", (value) => {
      return value && value.name.endsWith(".csv");
    }),
});

export default function OrderCreate() {
  const navigate = useNavigate();
  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  return (
    <div className="max-w-3xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Order</h1>
        <p className="mt-2 text-sm text-gray-600">
          Upload a CSV file to process
        </p>
      </div>

      <div className="p-6 bg-white rounded-lg shadow">
        <Formik
          initialValues={{ file: null }}
          validationSchema={OrderCreateSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const formData = new FormData();
              formData.append("file", values.file);

              await createOrder(formData).unwrap();
              navigate("/orders", {
                state: {
                  message: "Order created successfully. Processing started.",
                },
              });
            } catch (err) {
              console.error("Failed to create order:", err);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ setFieldValue, isSubmitting }) => (
            <Form>
              {error && (
                <div className="px-4 py-3 mb-4 text-red-700 bg-red-100 border border-red-400 rounded">
                  {error.data?.message || "Failed to create order"}
                </div>
              )}

              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  CSV File
                </label>
                <input
                  id="file"
                  name="file"
                  type="file"
                  accept=".csv"
                  onChange={(event) => {
                    setFieldValue("file", event.currentTarget.files[0]);
                  }}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
                <ErrorMessage
                  name="file"
                  component="div"
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => navigate("/orders")}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isLoading}
                  className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  {isSubmitting || isLoading ? "Uploading..." : "Create Order"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
