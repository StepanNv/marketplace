import { Transform } from 'class-transformer';

export function Trim() {
  return Transform(({ value }): unknown =>
    typeof value === 'string' ? value.trim() : value,
  );
}
