export default function NotificationWidget({ notifications }) {
  return (
    <div className="bg-white rounded-xl shadow-lg">

      <div className="border-b p-5">

        <h2 className="text-xl font-bold">
          🔔 Notifications
        </h2>

      </div>

      <div className="p-5 space-y-4">

        {!notifications.length && <p className="text-gray-500">No notifications.</p>}
        {notifications.map((item) => (

          <div
            key={item.id}
            className="flex items-start gap-4 border-b pb-3"
          >

            <div className="text-2xl">
              {item.icon}
            </div>

            <div>

              <h3 className="font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm">
                {item.message}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}