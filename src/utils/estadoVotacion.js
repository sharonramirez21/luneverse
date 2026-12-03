export function estadoDe(v, ahora = Date.now()) {
  if (ahora < new Date(v.inicio).getTime()) return "proxima";
  if (ahora < new Date(v.cierre).getTime()) return "abierta";
  return "cerrada";
}