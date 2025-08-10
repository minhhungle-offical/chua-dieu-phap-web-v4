import { FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from '@mui/material'
import { useState } from 'react'

interface Option {
  label: string
  value: string
}

interface SortFieldProps {
  label: string
  optionList: Option[]
  hideOptionAll?: boolean
  defaultValue?: string
  onChange?: (value: string) => void
}

export function SortField({
  label,
  optionList,
  hideOptionAll = false,
  defaultValue = '',
  onChange,
}: SortFieldProps) {
  const [value, setValue] = useState<string>(defaultValue)

  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedValue = event.target.value

    if (selectedValue === 'all') {
      onChange?.('')
      setValue('all')
      return
    }

    onChange?.(selectedValue)
    setValue(selectedValue)
  }

  return (
    <FormControl fullWidth sx={{ minWidth: 200 }}>
      <InputLabel>{label}</InputLabel>
      <Select value={value} label={label} onChange={handleChange}>
        {!hideOptionAll && <MenuItem value="all">Tất cả</MenuItem>}
        {optionList.map((option, idx) => (
          <MenuItem key={idx} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
