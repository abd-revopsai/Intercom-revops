export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">
          Welcome to Operator Mode
        </h1>
        <p className="text-gray-600 mb-6">
          This sidebar is cloned from Intercom. Try these features:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Hover over the sidebar to expand it</li>
          <li>Click the pin icon to keep it expanded</li>
          <li>Click navigation items to see active states</li>
          <li>Notice the badge on the Inbox item</li>
          <li>See the keyboard shortcut hint on Search</li>
        </ul>
      </div>
    </div>
  );
}
