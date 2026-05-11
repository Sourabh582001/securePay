import { PaymentForm } from "@/components/PaymentForm";
import { OrderSummary } from "@/components/OrderSummary";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">Payment Gateway</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <OrderSummary />
          </div>
          <div>
            <PaymentForm />
          </div>
        </div>
      </div>
    </div>
  );
}
