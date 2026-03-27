import { api } from '../../lib/axios'
import { CombosEndPoints } from './constant'
import type {comboDetailRequest, comboDetailResponse, comboResponse } from './type'

export async function getCombos(
  params?: Record<string, string | number | boolean>
) {
  const res = await api.get<comboResponse>(
    CombosEndPoints.GetCombos,
    params ? { params } : undefined
  )

  return res.data
}

export async function getComboDetail({ id }: comboDetailRequest) {
  const res = await api.get<comboDetailResponse>(
    CombosEndPoints.GetComboDetail(id)
  )

  return res.data
}

