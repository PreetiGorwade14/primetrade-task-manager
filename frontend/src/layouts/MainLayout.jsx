export default function MainLayout({ children, user }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#0f172a] text-white p-5">
        <h1 className="text-xl font-bold mb-6">PrimeTrade</h1>

        <p className="text-sm text-gray-400 mb-4">
          Role: {user.role}
        </p>

        <nav className="flex flex-col gap-3">
          <a href="/dashboard" className="hover:bg-gray-700 p-2 rounded">
            Dashboard
          </a>

          {user.role === "admin" && (
            <a href="/admin" className="hover:bg-gray-700 p-2 rounded">
              Admin Panel
            </a>
          )}
        </nav>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}