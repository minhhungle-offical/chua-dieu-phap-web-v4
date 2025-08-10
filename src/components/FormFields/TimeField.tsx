/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from '@mui/material'
import { TimeField as Time } from '@mui/x-date-pickers/TimeField'
import dayjs from 'dayjs'
import { useController, type Control } from 'react-hook-form'

interface TimeFieldProps {
  label?: string
  control: Control<any>
  name: string
}

export function TimeField({ label, control, name }: TimeFieldProps) {
  const {
    field: { onChange, value, ref },
    fieldState: { error },
  } = useController({ name, control })

  const parsedValue = value ? dayjs(value) : null

  return (
    <Box>
      {label && (
        <Typography variant="caption" fontWeight={600} color="text.secondary" gutterBottom>
          {label}
        </Typography>
      )}
      <Time
        value={parsedValue}
        onChange={(date) => onChange(date ? date.toISOString() : null)}
        inputRef={ref}
        slotProps={{
          textField: {
            fullWidth: true,
            error: !!error,
            helperText: error?.message,
          },
        }}
      />
    </Box>
  )
}
