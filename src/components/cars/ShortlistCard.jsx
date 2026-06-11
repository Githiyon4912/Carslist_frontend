import { Link } from 'react-router-dom';
import MatchScore from './MatchScore';
import RationaleChip from './RationaleChip';
import CarImage from './CarImage';
import { formatPrice } from '../../lib/format';

function mileageLabel(car) {
  const unit = car.fuelType === 'electric' ? 'km/kWh' : 'km/L';
  return `${car.mileage} ${unit}`;
}

export default function ShortlistCard({ result, onSave }) {
  const { car, matchScore, rationale } = result;

  return (
    <article className="card-shine group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all">
      <div className="relative overflow-hidden">
        <CarImage
          src={car.imageUrl}
          alt={`${car.make} ${car.model}`}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="text-white">
            <h2 className="text-lg font-bold drop-shadow">
              {car.make} {car.model}
            </h2>
            <p className="text-sm text-blue-100">{car.variant}</p>
          </div>
          <MatchScore score={matchScore} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          {rationale.slice(0, 3).map((line) => (
            <RationaleChip key={line}>{line}</RationaleChip>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          {[
            { label: 'Price', value: formatPrice(car.price) },
            { label: 'Mileage', value: mileageLabel(car) },
            { label: 'Seats', value: `${car.seatingCapacity}` },
            { label: 'Fuel', value: car.fuelType },
          ].map((spec) => (
            <div key={spec.label} className="rounded-lg bg-accent-soft/50 px-3 py-2">
              <p className="text-xs text-ink-muted">{spec.label}</p>
              <p className="font-semibold capitalize text-ink">{spec.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-auto flex gap-3 pt-5">
          <Link
            to={`/cars/${car._id}`}
            className="flex-1 rounded-xl bg-accent py-2.5 text-center text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:bg-accent-hover"
          >
            View details
          </Link>
          <button
            type="button"
            onClick={() => onSave?.(result)}
            className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-ink-muted transition hover:border-accent hover:text-accent"
          >
            Save
          </button>
        </div>
      </div>
    </article>
  );
}
