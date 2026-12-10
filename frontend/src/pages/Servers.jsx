import ServerTable from '../components/ServerTable';

export default function Servers({ servers, onDelete }) {
  return (
    <>
      <h3 className="mb-4">Servers</h3>
      <div className="panel">
        <div className="panel-header">Semua Server</div>
        <ServerTable servers={servers} onDelete={onDelete} />
      </div>
    </>
  );
}
