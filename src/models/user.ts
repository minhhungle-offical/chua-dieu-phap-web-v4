
export type UserRole = 'member' | 'admin' | 'owner'
export type Gender = 'male' | 'female' | 'other'
export type Avatar = {
  url: string
  publicId: string
}

export interface User extends Document {
  email: string
  phone?: string
  role: UserRole
  isVerified: boolean

  fullName: string
  dharmaName?: string
  ordinationDate?: Date
  dateOfBirth?: Date
  gender?: Gender
  address?: string
  notes?: string

  otp?: string
  otpExpiresAt?: Date
  loginAttempts: number
  lastLoginAt?: Date

  avatar?: Avatar
  createdAt: Date
  updatedAt: Date
}