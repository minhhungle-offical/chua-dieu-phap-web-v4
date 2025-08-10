import { InputField } from '@/components/FormFields/InputField'
import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  email: z
    .string()
    .nonempty('Email không được để trống')
    .refine((val) => !val || /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val), {
      message: 'Invalid email format',
    }),
})

export type LoginPayload = z.infer<typeof schema>

export interface LoginFormProps {
  loading?: boolean
  onSubmit: (data: LoginPayload) => Promise<void> | void
}

export function LoginForm({ loading, onSubmit }: LoginFormProps) {
  const { control, handleSubmit } = useForm<LoginPayload>({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(schema),
  })

  const handleFormSubmit = handleSubmit((formValues: LoginPayload) => {
    onSubmit?.(formValues)
  })

  return (
    <Stack component="form" noValidate onSubmit={handleFormSubmit} spacing={3}>
      <InputField control={control} name="email" label="Email" placeholder="Nhập email của bạn" />

      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : undefined}
      >
        {loading ? 'Đang gửi...' : 'Đăng nhập'}
      </Button>
    </Stack>
  )
}
