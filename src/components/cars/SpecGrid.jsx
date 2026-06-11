import { formatPrice } from '../../lib/format';

function SpecItem({ label, value }) {
  if (value === undefined || value === null || value === '') return null;
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
    </div>
  );
}

function formatMileage(car) {
  const unit = car.fuelType === 'electric' ? 'km/kWh' : 'km/L';
  return `${car.mileage} ${unit}`;
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

export default function SpecGrid({ car }) {
  const specs = car.specs || {};

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <SpecItem label="On-road price" value={formatPrice(car.price)} />
      <SpecItem label="Mileage" value={formatMileage(car)} />
      <SpecItem label="Fuel type" value={capitalize(car.fuelType)} />
      <SpecItem label="Body type" value={capitalize(car.bodyType)} />
      <SpecItem label="Transmission" value={capitalize(car.transmission)} />
      <SpecItem label="Seating" value={`${car.seatingCapacity} seats`} />
      <SpecItem label="Boot space" value={`${car.bootSpaceL} L`} />
      <SpecItem label="Safety rating" value={`${car.safetyRating}★ NCAP`} />
      <SpecItem
        label="Annual maintenance"
        value={formatPrice(car.annualMaintenanceCost)}
      />
      <SpecItem
        label="Engine"
        value={car.engineCC > 0 ? `${car.engineCC} cc` : 'Electric motor'}
      />
      <SpecItem label="Year" value={String(car.year)} />
      <SpecItem label="Avg. rating" value={`${car.avgRating}/5`} />
      {specs.airbags != null && (
        <SpecItem label="Airbags" value={String(specs.airbags)} />
      )}
      {specs.sunroof != null && (
        <SpecItem label="Sunroof" value={specs.sunroof ? 'Yes' : 'No'} />
      )}
      {specs.adas != null && (
        <SpecItem label="ADAS" value={specs.adas ? 'Yes' : 'No'} />
      )}
    </dl>
  );
}
