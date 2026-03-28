import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SchedulePage from "./components/SchedulePage";

export default function App() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 w-full">
        <Header />
        <SchedulePage />
        <Footer />
      </div>
    </div>
  );
}
