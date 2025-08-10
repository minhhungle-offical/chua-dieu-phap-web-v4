/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, FormControlLabel, Switch, Typography } from '@mui/material'
import React from 'react'
import { useController, type Control } from 'react-hook-form'

interface StatusFieldProps {
  label?: string
  control: Control<any>
  name: string
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
  disabled?: boolean
  onFieldChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  [key: string]: unknown
}

export function StatusField({
  label,
  control,
  name,
  color = 'success',
  disabled = false,
  onFieldChange,
  ...props
}: StatusFieldProps) {
  const {
    field: { onChange, value, ref },
    fieldState: { error },
  } = useController({
    name,
    control,
    defaultValue: true,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked)
    onFieldChange?.(e)
  }

  return (
    <Box>
      {label && (
        <Typography
          variant="caption"
          fontWeight={600}
          color="text.secondary"
          mb={0.5}
          sx={{ display: 'block' }}
        >
          {label}
        </Typography>
      )}
      <FormControlLabel
        control={
          <Switch
            checked={!!value}
            onChange={handleChange}
            inputRef={ref}
            disabled={disabled}
            color={color}
            {...props}
          />
        }
        label=""
      />
      {error && (
        <Typography variant="caption" color="error" mt={0.5}>
          {error.message}
        </Typography>
      )}
    </Box>
  )
}
