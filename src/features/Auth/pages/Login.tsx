import { Box, Container, Dialog, Paper, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { LoginForm, type LoginPayload } from '../components/LoginForm'
import { VerifyOtpForm, type VerifyOtpPayload } from '../components/VerifyOtpForm'
import { authApi } from '@/api/authApi'
import { useSnackbar } from 'notistack'
import { Navigate, useNavigate } from 'react-router-dom'
import { authStore, type AuthState } from '@/store/auth'
import { primaryLogoUrl } from '@/constants/common'

export default function Login() {
  const [email, setEmail] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const navigate = useNavigate()

  const token = authStore((state: AuthState) => state.token)
  const setToken = authStore((state: AuthState) => state.setToken)
  const setProfile = authStore((state: AuthState) => state.setProfile)

  const handleEmailSubmit = async (data: LoginPayload) => {
    setLoading(true)
    try {
      await authApi.login(data)
      setEmail(data.email)
      enqueueSnackbar('OTP đã được gửi tới email của bạn.', { variant: 'success' })
    } catch (error: unknown) {
      enqueueSnackbar(`${error}` || 'Gửi OTP thất bại', { variant: 'error' })
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtpSubmit = async (data: VerifyOtpPayload) => {
    setLoading(true)
    try {
      const res = await authApi.verifyOtp({ ...data, email })

      const token = res.token
      delete res.token

      localStorage.setItem('token', token)
      setToken(token)
      setProfile(res)

      enqueueSnackbar('Xác thực thành công.', { variant: 'success' })
      navigate('/bang-dieu-khien')
    } catch (error: unknown) {
      enqueueSnackbar(`${error}` || 'Xác thực OTP thất bại', { variant: 'error' })
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (token) {
    return <Navigate to="/bang-dieu-khien" />
  }

  return (
    <Container maxWidth="sm">
      <Stack justifyContent="center" alignItems="center" minHeight="100vh">
        <Paper sx={{ p: 3, width: '100%' }}>
          <Stack justifyContent="center" alignItems="center" spacing={3} mb={3}>
            <Box component="img" width={100} src={primaryLogoUrl} alt="logo" />

            <Typography variant="h4" fontWeight={500}>
              Đăng nhập tài khoản
            </Typography>
          </Stack>

          <Box>
            <LoginForm loading={loading} onSubmit={handleEmailSubmit} />
          </Box>
        </Paper>
      </Stack>

      <Dialog fullWidth maxWidth="xs" open={!!email} onClose={() => setEmail('')}>
        <Box sx={{ p: 3 }}>
          <Stack justifyContent="center" alignItems="center" spacing={3} mb={3}>
            <Box component="img" width={100} src={primaryLogoUrl} alt="logo" />

            <Typography variant="h4" fontWeight={500}>
              Xác thực tài khoản
            </Typography>
          </Stack>

          <Box>
            <VerifyOtpForm loading={loading} onSubmit={handleVerifyOtpSubmit} />
          </Box>
        </Box>
      </Dialog>
    </Container>
  )
}
