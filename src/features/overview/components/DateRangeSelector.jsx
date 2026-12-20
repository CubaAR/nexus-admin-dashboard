import { useDateRange } from '../../../shared/hooks/useDateRange';
import { dateRangeOptions } from '../utils/analytics';

export function DateRangeSelector({
  range: propRange,
  onRangeChange,
  label = 'Dashboard date range',
}) {
  const [storeRange, setStoreRange] = useDateRange();
  const range = propRange ?? storeRange;
  const handleChange = onRangeChange ?? setStoreRange;

  return (
    <label className="range-control">
      <span className="sr-only">{label}</span>
      <select value={range} onChange={(event) => handleChange(event.target.value)}>
        {dateRangeOptions.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
