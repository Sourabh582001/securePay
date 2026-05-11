"use client";
import { useForm } from 'react-hook-form';

export const PaymentForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    // Yahan payment processing logic (mocked) aayega
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Payment Details</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="cardholderName" className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
          <input 
            id="cardholderName" 
            type="text" 
            {...register("cardholderName", { required: 'Name is required' })}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
          {errors.cardholderName && <p className="text-red-500 text-xs mt-1">{errors.cardholderName.message}</p>}
        </div>

        <div>
          <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
          <input 
            id="cardNumber" 
            type="text" 
            placeholder="0000 0000 0000 0000"
            {...register("cardNumber", { 
              required: 'Card number is required', 
              pattern: { 
                value: /^\d{16}$/,
                message: 'Invalid card number format (16 digits)'
              }
            })}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
          {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
            <input 
              id="expiryDate" 
              type="text" 
              placeholder="MM/YY"
              {...register("expiryDate", { 
                required: 'Expiry date is required',
                pattern: {
                  value: /^(0[1-9]|1[0-2])\/([2-9][0-9])$/,
                  message: 'Invalid date format (MM/YY)'
                }
              })}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate.message}</p>}
          </div>
          <div>
            <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV/CVC</label>
            <input 
              id="cvv" 
              type="text" 
              placeholder="123"
              {...register("cvv", { 
                required: 'CVV is required', 
                pattern: {
                  value: /^\d{3,4}$/,
                  message: 'Invalid CVV (3 or 4 digits)'
                }
              })}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv.message}</p>}
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300"
        >
          Pay Now ($160.00)
        </button>
      </form>
    </div>
  );
};
