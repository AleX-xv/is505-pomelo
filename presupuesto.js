export function resumenPresupuesto(proyecto, sesiones) {
  const usados = sesiones.reduce((total, sesion) =>
    sesion.projectId === proyecto.id ? total + sesion.minutes : total, 0)
  const presupuesto = Math.round(proyecto.budget * 60)
  return {
    usados,
    saldo: presupuesto - usados,
    porcentaje: Math.round(usados * 100 / presupuesto)
  }
}