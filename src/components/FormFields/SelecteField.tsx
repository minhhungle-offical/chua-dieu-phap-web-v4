import {
  Box,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  Typography,
  type SelectProps,
} from '@mui/material'
import { useController, type Control } from 'react-hook-form'

interface Option {
  label: string
  value: string | number
}

interface SelectFieldProps
  extends Omit<SelectProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'ref'> {
  label?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>
  name: string
  options: Option[]
  placeholder?: string
}

export function SelectField({
  label,
  control,
  name,
  options,
  placeholder = '-- Select an item --',
  ...props
}: SelectFieldProps) {
  const {
    field: { onChange, onBlur, value, ref },
    fieldState: { error },
  } = useController({
    name,
    control,
  })

  return (
    <Box>
      {label && (
        <Typography variant="caption" fontWeight={600} color="textSecondary" gutterBottom>
          {label}
        </Typography>
      )}
      <FormControl fullWidth error={!!error} sx={{ mt: 0.5 }}>
        <Select
          name={name}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          inputRef={ref}
          displayEmpty
          {...props}
        >
          <MenuItem value="" disabled>
            {placeholder}
          </MenuItem>
          {options.map(({ label, value }) => (
            <MenuItem key={value} value={value}>
              {label}
            </MenuItem>
          ))}
        </Select>
        {error && <FormHelperText>{error.message}</FormHelperText>}
      </FormControl>
    </Box>
  )
}
