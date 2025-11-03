import Dashboard from "./components/dashboard/Dashboard";
import Navbar from "./components/navbar/Navbar";


function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow p-6">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
