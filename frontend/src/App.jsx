import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Servers from './pages/Servers';
import AddServer from './pages/AddServer';
import EditServer from './pages/EditServer';
import { dummyServers } from './data/dummyServers';

export default function App() {
  const [servers, setServers] = useState(dummyServers);

  const addServer = (data) =>
    setServers((prev) => [...prev, { ...data, id: Date.now() }]);

  const updateServer = (id, data) =>
    setServers((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));

  const deleteServer = (id) => {
    if (window.confirm('Hapus server ini?')) {
      setServers((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <>
      <header className="topbar">IoT Server Monitoring Dashboard</header>
      <div className="layout">
        <Sidebar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard servers={servers} onDelete={deleteServer} />} />
            <Route path="/servers" element={<Servers servers={servers} onDelete={deleteServer} />} />
            <Route path="/servers/add" element={<AddServer onAdd={addServer} />} />
            <Route path="/servers/edit/:id" element={<EditServer servers={servers} onUpdate={updateServer} />} />
          </Routes>
        </main>
      </div>
    </>
  );
}