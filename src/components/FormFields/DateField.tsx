/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from '@mui/material'
import { DatePicker, type DatePickerProps } from '@mui/x-date-pickers'
import dayjs, { type Dayjs } from 'dayjs'
import { useController, type Control } from 'react-hook-form'

interface DateFieldProps extends Omit<DatePickerProps, 'value' | 'onChange'> {
  label?: string
  control: Control<any>
  name: string
}

export function DateField({ label, control, name, ...props }: DateFieldProps) {
  const {
    field: { onChange, value },
    fieldState: { error },
  } = useController({
    name,
    control,
  })

  const parsedValue = value && dayjs(value).isValid() ? dayjs(value) : null

  return (
    <Box>
      {label && (
        <Typography variant="caption" fontWeight={600} color="text.secondary" gutterBottom>
          {label}
        </Typography>
      )}

      <DatePicker
        value={parsedValue}
        onChange={(date) => {
          onChange(date ? (date as Dayjs).toISOString() : null)
        }}
        slotProps={{
          textField: {
            fullWidth: true,
            error: !!error,
            helperText: error?.message,
            sx: { '& .MuiOutlinedInput-root': { minHeight: 56 } },
          },
        }}
        {...props}
      />
    </Box>
  )
}
