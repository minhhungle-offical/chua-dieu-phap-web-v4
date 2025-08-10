/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Response } from '@/models/common'
import axiosClient from './axiosClient'

export interface JwtPayload {
  userId: string
  email: string
  role: string
  fullName: string
  token: string
}

const url = '/auth'

export const authApi = {
  login(body: { email: string }): Promise<any> {
    return axiosClient.post(`${url}/login`, body)
  },
  verifyOtp(body: { otp: string; email: string }): Promise<any> {
    return axiosClient.post(`${url}/verify-otp`, body)
  },
  resendOtp(body: { email: string }): Promise<any> {
    return axiosClient.post(`${url}/verify-otp`, body)
  },
  getMe(): Promise<Response<JwtPayload>> {
    return axiosClient.get(`${url}/me`)
  },
  updateMe(): Promise<Response<any>> {
    return axiosClient.put(`${url}/me`)
  },
}
