import { useNavigate } from 'react-router-dom';
import ServerForm from '../components/ServerForm';

export default function AddServer({ onAdd }) {
  const navigate = useNavigate();

  return (
    <>
      <h3 className="mb-4">Add Server</h3>
      <div className="panel">
        <ServerForm
          submitLabel="Simpan"
          onSubmit={(data) => { onAdd(data); navigate('/servers'); }}
        />
      </div>
    </>
  );
}
