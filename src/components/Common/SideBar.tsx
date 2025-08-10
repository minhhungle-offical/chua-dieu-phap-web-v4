import { logoUrl } from '@/constants/common'
import type { Nav } from '@/models/nav'
import {
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import React from 'react'
import { NavLink } from 'react-router-dom'
import PersonIcon from '@mui/icons-material/Person'
import LogoutIcon from '@mui/icons-material/Logout'

interface Profile {
  name: string
  role: string
}

interface SideBarProps {
  menu: Nav[]
  profile?: Profile | null
  pathname: string
  open?: boolean
  logout?: () => void
  onClose?: () => void
}

export const SideBar: React.FC<SideBarProps> = ({
  profile,
  logout,
  open = true,
  onClose,
  pathname,
  menu,
}) => {
  const drawerWidth = 200

  return (
    <Drawer
      variant="persistent"
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          bgcolor: 'grey.900',
          color: 'common.white',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 3,
        },
      }}
    >
      <Box sx={{ p: 3, display: 'flex' }}>
        <Box component="img" src={logoUrl} alt="Logo" sx={{ width: 70, objectFit: 'contain' }} />
      </Box>

      {profile && (
        <Box sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: 'grey.700', width: 36, height: 36 }}>
            <PersonIcon />
          </Avatar>
          <Box sx={{ fontSize: 12, lineHeight: 1.2 }}>
            <Typography fontWeight="600">{profile.name}</Typography>
            <Typography color="grey.400" textTransform="capitalize">
              {profile.role}
            </Typography>
          </Box>
        </Box>
      )}

      <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
        <List disablePadding>
          {menu.map(({ label, path, icon }) => (
            <ListItemButton
              selected={pathname === path}
              key={label}
              component={NavLink}
              to={path}
              sx={{
                px: 3,
                py: 1.5,
                gap: 1.5,
                fontSize: 14,
                fontWeight: 500,
                color: 'grey.300',
                '&.active': {
                  bgcolor: 'grey.700',
                  color: 'common.white',
                  '&:hover': {
                    bgcolor: 'grey.800',
                  },
                },

                '&:hover': {
                  bgcolor: 'grey.800',
                  color: 'common.white',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 0 }}>{icon}</ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <Divider sx={{ borderColor: 'grey.800' }} />

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          onClick={logout}
          startIcon={<LogoutIcon />}
          sx={{
            justifyContent: 'flex-start',
            color: 'grey.300',
            fontSize: 14,
            '&:hover': {
              bgcolor: 'grey.800',
              color: 'common.white',
            },
          }}
        >
          Đăng xuất
        </Button>
      </Box>
    </Drawer>
  )
}
