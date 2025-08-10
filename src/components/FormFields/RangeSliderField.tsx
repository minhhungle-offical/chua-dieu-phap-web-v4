import React from 'react'
import Box from '@mui/material/Box'
import Slider from '@mui/material/Slider'

interface RangeSliderFieldProps {
  max?: number
  min?: number
  defaultValue?: number[]
  step?: number
  onChange?: (value: number[]) => void
}

export function RangeSliderField({
  max = 100,
  min = 0,
  defaultValue = [min, max],
  step = 1,
  onChange,
}: RangeSliderFieldProps) {
  const [value, setValue] = React.useState<number[]>(defaultValue)

  const handleValueChange = (_event: Event, newValue: number | number[]) => {
    if (Array.isArray(newValue)) {
      setValue(newValue)
      onChange?.(newValue)
    }
  }

  // Optionally create marks at every 10 units (or customize as needed)
  const marks = []
  for (let v = min; v <= max; v += 10) {
    marks.push({ value: v, label: v.toString() })
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Slider
        value={value}
        onChange={handleValueChange}
        valueLabelDisplay="auto"
        max={max}
        min={min}
        step={step}
        marks={marks}
        aria-label="Range slider"
      />
    </Box>
  )
}
