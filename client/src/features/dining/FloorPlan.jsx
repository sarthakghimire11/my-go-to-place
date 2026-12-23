import { EmptyState } from '../../components/ui/States.jsx';
import { TABLE_AREAS } from '../../utils/constants.js';
import { STATUS } from './tableStatus.js';
import TableGraphic from './TableGraphic.jsx';

const LEGEND = [...Object.values(STATUS).map((s) => [s.colour, s.label]), ['#e6c878', 'Selected']];

export default function FloorPlan({ tables, selectedId, onSelect, selectTaken }) {
  if (!tables.length) return <EmptyState title="No tables set up yet" />;
  return (
    <div className="space-y-4">
      <ul className="flex flex-wrap gap-4 text-xs text-cream/60">
        {LEGEND.map(([colour, label]) => (
          <li key={label} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: colour }} />{label}</li>
        ))}
      </ul>
      {TABLE_AREAS.filter((area) => tables.some((t) => t.area === area)).map((area) => (
        <section key={area} className="card bg-[radial-gradient(circle,#c9a44c18_1px,transparent_1px)] [background-size:18px_18px] p-4">
          <h3 className="mb-3 text-xl text-gold">{area}</h3>
          <div className="flex flex-wrap items-center gap-4">
            {tables.filter((t) => t.area === area).map((table, index) => (
              <TableGraphic key={table._id} table={table} index={index} onSelect={onSelect} selectTaken={selectTaken} isSelected={table._id === selectedId} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
