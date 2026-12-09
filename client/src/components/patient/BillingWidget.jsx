export default function BillingWidget({ bills }) {
  const pending = bills.filter((bill) => bill.payment_status === "Pending");

  return (
    <div className="bg-white rounded-xl shadow-lg">

      <div className="border-b p-5">
        <h2 className="text-xl font-bold">
          💳 Pending Bills
        </h2>
      </div>

      <div className="p-5">

        {pending.length === 0 ? (

          <p className="text-gray-500">
            No pending bills.
          </p>

        ) : (

          pending.slice(0, 5).map((bill) => (

            <div
              key={bill.id}
              className="border-b py-3 flex justify-between items-center"
            >

              <div>

                <h3 className="font-semibold">
                  #{bill.invoice_number}
                </h3>

                <p className="text-sm text-gray-500">
                  ₹{bill.amount}
                </p>

              </div>

              <span
                className="px-3 py-1 rounded-full text-white text-sm bg-red-600"
              >
                {bill.payment_status}
              </span>

            </div>

          ))

        )}

      </div>

    </div>
  );
}