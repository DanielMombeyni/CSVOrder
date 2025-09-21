import { useParams, Link } from "react-router-dom";
import { useGetOrderQuery } from "../../services/apiSlice";

export default function OrderDetail() {
  const { id } = useParams();
  const { data: order, error, isLoading } = useGetOrderQuery(id);

  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "PROCESSING":
        return "bg-blue-100 text-blue-800";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "FAILED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-b-2 border-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
        <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
          {error.data?.message || "Failed to fetch order details"}
        </div>
        <div className="mt-4">
          <Link
            to="/orders"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            &larr; Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          to="/orders"
          className="font-medium text-indigo-600 hover:text-indigo-500"
        >
          &larr; Back to Orders
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">Order Details</h1>
      </div>

      {order ? (
        <div className="overflow-hidden bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Order #{order.id}
            </h3>
            <p className="max-w-2xl mt-1 text-sm text-gray-500">
              Details and processing results
            </p>
          </div>
          <div className="border-t border-gray-200">
            <dl>
              <div className="px-4 py-5 bg-gray-50 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Status</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </dd>
              </div>
              <div className="px-4 py-5 bg-white sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">File</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {order.file.split("/").pop()}
                </dd>
              </div>
              <div className="px-4 py-5 bg-gray-50 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Created</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {new Date(order.created_at).toLocaleString()}
                </dd>
              </div>
              <div className="px-4 py-5 bg-white sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500">Updated</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {new Date(order.updated_at).toLocaleString()}
                </dd>
              </div>
              {order.result && (
                <div className="px-4 py-5 bg-gray-50 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">Result</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    <pre className="p-4 overflow-auto whitespace-pre-wrap bg-gray-100 rounded max-h-96">
                      {typeof order.result === "object"
                        ? JSON.stringify(order.result, null, 2)
                        : order.result}
                    </pre>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      ) : (
        <div className="px-4 py-3 text-yellow-700 bg-yellow-100 border border-yellow-400 rounded">
          Order not found
        </div>
      )}
    </div>
  );
}
