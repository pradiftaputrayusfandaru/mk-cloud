cat > src/layouts/MainLayout.jsx <<'EOF'
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="main-wrapper">
        <Sidebar />

        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  );
}

export default MainLayout;
EOF