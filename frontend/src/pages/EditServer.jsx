import { useNavigate, useParams } from 'react-router-dom';
import ServerForm from '../components/ServerForm';

export default function EditServer({ servers, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const server = servers.find((s) => s.id === Number(id));

  if (!server) return <p>Server tidak ditemukan.</p>;

  return (
    <>
      <h3 className="mb-4">Edit Server</h3>
      <div className="panel">
        <ServerForm
          initial={server}
          submitLabel="Update"
          onSubmit={(data) => { onUpdate(server.id, data); navigate('/servers'); }}
        />
      </div>
    </>
  );
}
