cat > src/components/Navbar.jsx <<'EOF'
function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary shadow-sm">
      <div className="container-fluid px-4">
        <span className="navbar-brand fw-bold">
          IoT Server Monitoring Dashboard
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
EOF