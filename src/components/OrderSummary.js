export const OrderSummary = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Order Summary</h2>
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-600">1 x Modern Web Course</span>
          <span className="font-semibold">$150.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">1 x UI/UX Design Kit</span>
          <span className="font-semibold">$50.00</span>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
          <span className="text-gray-600">Discount (SAVE20)</span>
          <span className="font-semibold text-green-500">-$40.00</span>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between text-xl font-bold">
          <span className="text-gray-800">Total</span>
          <span className="text-gray-900">$160.00</span>
        </div>
      </div>
    </div>
  );
};
