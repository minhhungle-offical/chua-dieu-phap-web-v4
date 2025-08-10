import { VerifyOtpField } from '@/components/FormFields/VerifyOtpField'
import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  otp: z
    .string()
    .min(6, 'OTP phải đủ 6 chữ số')
    .max(6, 'OTP phải đủ 6 chữ số')
    .regex(/^\d{6}$/, 'OTP chỉ gồm số'),
})

export type VerifyOtpPayload = z.infer<typeof schema>

export interface VerifyOtpFormProps {
  loading?: boolean
  onSubmit: (data: VerifyOtpPayload) => Promise<void> | void
}

export function VerifyOtpForm({ loading, onSubmit }: VerifyOtpFormProps) {
  const { control, handleSubmit } = useForm<VerifyOtpPayload>({
    defaultValues: {
      otp: '',
    },
    resolver: zodResolver(schema),
  })

  const handleFormSubmit = handleSubmit((data) => {
    onSubmit?.(data)
  })

  return (
    <Stack component="form" noValidate onSubmit={handleFormSubmit} spacing={3}>
      <VerifyOtpField control={control} name="otp" />

      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : undefined}
      >
        {loading ? 'Đang xác thực...' : 'Xác thực'}
      </Button>
    </Stack>
  )
}
