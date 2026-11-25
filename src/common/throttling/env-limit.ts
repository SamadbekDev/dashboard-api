/**
 * Decorator arguments are evaluated when the class is defined — before the
 * environment is loaded — so limits that operators/tests may tune are passed as
 * a function, which the throttler calls on every request.
 */
export const envLimit = (name: string, fallback: number) => () => {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 ? value : fallback;
};
