/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, TextField, Typography, type TextFieldProps } from '@mui/material'
import React from 'react'
import { useController, type Control } from 'react-hook-form'

interface InputFieldProps extends Omit<TextFieldProps, 'name' | 'control'> {
  name: string
  control: Control<any>
  label?: string
  onFieldChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

export function InputField({
  multiline = false,
  rows = 4,
  label,
  control,
  name,
  placeholder,
  onFieldChange,
  ...props
}: InputFieldProps) {
  const {
    field: { onChange, onBlur, value, ref },
    fieldState: { error },
  } = useController({ name, control })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e)
    onFieldChange?.(e)
  }

  return (
    <Box>
      {label && (
        <Typography variant="caption" fontWeight={600} color="textSecondary" gutterBottom>
          {label}
        </Typography>
      )}
      <TextField
        size="medium"
        variant="outlined"
        multiline={multiline}
        rows={rows}
        fullWidth
        name={name}
        value={value ?? ''}
        onChange={handleChange}
        onBlur={onBlur}
        inputRef={ref}
        error={!!error}
        helperText={error?.message}
        placeholder={placeholder}
        {...props}
      />
    </Box>
  )
}
