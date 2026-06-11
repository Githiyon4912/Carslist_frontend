import { Link } from 'react-router-dom';
import CarImage from './CarImage';
import { formatPrice } from '../../lib/format';

function mileageLabel(car) {
  const unit = car.fuelType === 'electric' ? 'km/kWh' : 'km/L';
  return `${car.mileage} ${unit}`;
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

export default function CarCatalogCard({ car }) {
  return (
    <article className="card-shine group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all">
      <Link to={`/cars/${car._id}`} className="relative block overflow-hidden">
        <CarImage
          src={car.imageUrl}
          alt={`${car.make} ${car.model}`}
          className="h-40 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold capitalize text-ink shadow">
            {car.bodyType}
          </span>
          <span className="rounded-full bg-accent/90 px-2 py-0.5 text-xs font-semibold capitalize text-white shadow">
            {car.fuelType}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to={`/cars/${car._id}`} className="hover:text-accent">
          <h3 className="font-bold text-ink">
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-ink-muted line-clamp-1">{car.variant}</p>
        </Link>

        <p className="mt-2 text-lg font-bold text-accent">{formatPrice(car.price)}</p>

        <p className="mt-1 text-xs text-ink-muted sm:text-sm">
          {mileageLabel(car)} · {car.seatingCapacity} seats · {capitalize(car.transmission)}
        </p>

        <Link
          to={`/cars/${car._id}`}
          className="mt-auto pt-4 text-sm font-semibold text-accent hover:underline"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}
