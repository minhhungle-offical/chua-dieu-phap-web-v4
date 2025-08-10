/* eslint-disable @typescript-eslint/no-explicit-any */
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded'
import { Avatar, Box, Typography } from '@mui/material'
import { useSnackbar } from 'notistack'
import React from 'react'
import { useController, type Control } from 'react-hook-form'

interface AvatarUploadProps {
  imageUrl?: string
  name: string
  control: Control<any>
  label?: string
  width?: number
  height?: number
}

export function AvatarUpload({
  imageUrl,
  name,
  control,
  label,
  width = 80,
  height = 80,
}: AvatarUploadProps) {
  const {
    field: { onChange, value },
  } = useController({
    control,
    name,
  })
  const { enqueueSnackbar } = useSnackbar()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      enqueueSnackbar('Kích thước file không được vượt quá 5MB!', { variant: 'error' })
      return
    }

    if (!file.type.startsWith('image/')) {
      enqueueSnackbar('Chỉ hỗ trợ file ảnh!', { variant: 'error' })
      return
    }

    const preview = URL.createObjectURL(file)
    onChange({ file, preview })
  }

  const previewUrl = value?.preview || imageUrl
  const inputId = `avatar-upload-${name}`

  return (
    <Box>
      {label && (
        <Typography variant="body2" mb={1}>
          {label}
        </Typography>
      )}
      <Box component="label" htmlFor={inputId} sx={{ cursor: 'pointer', display: 'inline-block' }}>
        <Avatar
          sx={{ width, height, position: 'relative' }}
          aria-label="upload avatar"
          alt={label || 'avatar'}
          src={previewUrl}
        >
          {!previewUrl && <CloudUploadRoundedIcon fontSize="large" />}
        </Avatar>
      </Box>

      <input
        hidden
        accept="image/*"
        id={inputId}
        type="file"
        onChange={handleFileChange}
        aria-hidden="true"
      />
    </Box>
  )
}
