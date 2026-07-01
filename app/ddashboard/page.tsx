
import React from "react";





export default function Page() {
  return (
    <div className="space-y-6 ">
      
 
      <div>
        <h2 className="text-2xl font-semibold text-green-900">
          Welcome back 
        </h2>
        <p className="text-gray-600">
          Here’s what’s happening with your account today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        
        <div className="rounded-md bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Balance</p>
          <h3 className="text-xl font-bold text-green-900">₦250,000</h3>
        </div>

        <div className="rounded-md bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Transactions</p>
          <h3 className="text-xl font-bold text-green-900">128</h3>
        </div>

        <div className="rounded-md bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Savings</p>
          <h3 className="text-xl font-bold text-green-900">₦80,000</h3>
        </div>

      </div>

     
      <div className="rounded-md bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-green-900">
          Recent Activity
        </h3>

        <ul className="space-y-3 text-sm text-gray-600">
          <li>✔ Sent ₦5,000 to John</li>
          <li>✔ Received ₦20,000 from Savings</li>
          <li>✔ Airtime purchase ₦1,000</li>
        </ul>
      </div>

    </div>
  );
}
