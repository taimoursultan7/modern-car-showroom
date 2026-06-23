import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useMessages } from "../context/MessageContext";
import { useWishlist } from "../context/WishlistContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { messages, unreadCount, markAsRead, deleteMessage } = useMessages();
  const { wishlist, compareList } = useWishlist();
  const [activeTab, setActiveTab] = useState<"overview" | "messages" | "profile">("overview");
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const message = selectedMessage ? messages.find((m) => m.id === selectedMessage) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <img 
            src="/images/luxdrive-icon.jpg" 
            alt="LuxDrive Motors" 
            className="h-12 w-12 rounded-lg object-cover shadow-lg"
          />
          <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, {user.firstName}
          </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Manage your account, messages and saved vehicles
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-red-500 hover:bg-red-500 hover:text-white dark:border-slate-700 dark:text-slate-300"
        >
          Sign Out
        </button>
      </header>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-slate-500">Wishlist</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {wishlist.length}
          </p>
          <Link to="/wishlist" className="mt-2 inline-block text-sky-500 hover:text-sky-400">
            View all →
          </Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-slate-500">Comparing</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {compareList.length}
          </p>
          {compareList.length > 0 && (
            <Link to="/compare" className="mt-2 inline-block text-sky-500 hover:text-sky-400">
              View comparison →
            </Link>
          )}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-slate-500">Messages</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {unreadCount}
            <span className="ml-1 text-sm text-slate-400">unread</span>
          </p>
          <button
            onClick={() => setActiveTab("messages")}
            className="mt-2 inline-block text-sky-500 hover:text-sky-400"
          >
            View inbox →
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 text-xs dark:border-slate-800">
        {[
          { key: "overview" as const, label: "Overview" },
          { key: "messages" as const, label: `Messages ${unreadCount > 0 ? `(${unreadCount})` : ""}` },
          { key: "profile" as const, label: "Profile" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-t-lg px-4 py-2 font-medium transition ${
              activeTab === tab.key
                ? "border-b-2 border-sky-500 text-sky-500"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Quick Actions
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Link
                  to="/inventory"
                  className="rounded-lg border border-slate-200 p-4 transition hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Browse Inventory
                  </p>
                  <p className="mt-1 text-slate-500">Explore our collection of luxury vehicles</p>
                </Link>
                <Link
                  to="/contact"
                  className="rounded-lg border border-slate-200 p-4 transition hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Schedule Consultation
                  </p>
                  <p className="mt-1 text-slate-500">Book a meeting with our specialists</p>
                </Link>
              </div>
            </section>

            {wishlist.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Your Wishlist
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {wishlist.slice(0, 2).map((car) => (
                    <Link
                      key={car.id}
                      to={`/cars/${car.id}`}
                      className="flex gap-3 rounded-lg border border-slate-200 p-3 transition hover:border-sky-400 dark:border-slate-700"
                    >
                      <img
                        src={car.image}
                        alt={car.model}
                        className="h-16 w-24 rounded object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          {car.brand} {car.model.split(" ")[0]}
                        </p>
                        <p className="text-slate-500">${car.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === "messages" && (
          <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
            {/* Message List */}
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-white/80 p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Inbox</h2>
              {messages.length === 0 ? (
                <p className="py-8 text-center text-slate-500">No messages yet</p>
              ) : (
                <div className="space-y-1">
                  {messages.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => {
                        setSelectedMessage(msg.id);
                        if (!msg.read) markAsRead(msg.id);
                      }}
                      className={`w-full rounded-lg border p-3 text-left transition hover:border-sky-400 ${
                        selectedMessage === msg.id
                          ? "border-sky-400 bg-sky-50 dark:bg-slate-800"
                          : !msg.read
                            ? "border-sky-200 bg-sky-50/50 dark:border-sky-900 dark:bg-sky-950/20"
                            : "border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={`truncate font-semibold ${!msg.read ? "text-sky-600 dark:text-sky-400" : "text-slate-900 dark:text-slate-100"}`}
                        >
                          {msg.subject}
                        </p>
                        {!msg.read && (
                          <span className="h-2 w-2 flex-shrink-0 rounded-full bg-sky-500"></span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-[11px] text-slate-500">
                        {msg.type === "inbox" ? `From: ${msg.from}` : `To: ${msg.to}`}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {new Date(msg.date).toLocaleDateString()}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Message Detail */}
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              {message ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {message.subject}
                      </h2>
                      <p className="mt-1 text-slate-500">
                        {message.type === "inbox" ? `From: ${message.from}` : `To: ${message.to}`}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {new Date(message.date).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        deleteMessage(message.id);
                        setSelectedMessage(null);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1 text-[11px] transition hover:border-red-500 hover:bg-red-500 hover:text-white dark:border-slate-700"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {message.content}
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">
                  Select a message to read
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Account Information
              </h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Name</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    {user.firstName} {user.lastName}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Email</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    {user.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Phone</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    {user.phone || "Not provided"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Member Since</dt>
                  <dd className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                    {new Date(user.joinDate).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Preferences
              </h2>
              <div className="mt-4 space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">
                    Email notifications
                  </span>
                  <input type="checkbox" className="rounded" defaultChecked />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">
                    SMS notifications
                  </span>
                  <input type="checkbox" className="rounded" />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">
                    Marketing updates
                  </span>
                  <input type="checkbox" className="rounded" defaultChecked />
                </label>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
