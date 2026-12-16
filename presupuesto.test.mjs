import assert from 'node:assert/strict'
import test from 'node:test'
import { resumenPresupuesto } from './presupuesto.js'

const proyecto = {id:'pomelo', budget:2}
const otraSesion = {projectId:'otro', minutes:300}

test('El saldo y el porcentaje solo cuentan las sesiones del mismo proyecto', () => {
  const sesiones = [otraSesion, {projectId:'pomelo', minutes:90}]
  assert.deepEqual(resumenPresupuesto(proyecto, sesiones), {
    usados:90, saldo:30, porcentaje:75
  })
})

test('El presupuesto distingue el límite exacto del tiempo excedido', () => {
  const sesiones = [{projectId:'pomelo', minutes:120}]
  assert.deepEqual(resumenPresupuesto(proyecto, sesiones), {
    usados:120, saldo:0, porcentaje:100
  })
  sesiones.push({projectId:'pomelo', minutes:30})
  assert.deepEqual(resumenPresupuesto(proyecto, sesiones), {
    usados:150, saldo:-30, porcentaje:125
  })
})