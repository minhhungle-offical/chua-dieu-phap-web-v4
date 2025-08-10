import { Box, Stack } from '@mui/material'
import { SideBar } from '../Common/SideBar'
import { type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import PeopleIcon from '@mui/icons-material/People'
import SettingsIcon from '@mui/icons-material/Settings'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import EventIcon from '@mui/icons-material/Event'
import ArticleIcon from '@mui/icons-material/Article'
import SecurityIcon from '@mui/icons-material/Security'
import { type Nav } from '@/models/nav'

export interface MenuItem {
  label: string
  icon: React.ReactNode
  path: string
}

const menu: Array<Nav> = [
  { label: 'Khóa tu', icon: <MenuBookIcon />, path: '/bang-dieu-khien/khoa-tu' },
  { label: 'Sự kiện', icon: <EventIcon />, path: '/bang-dieu-khien/su-kien' },
  { label: 'Tin tức', icon: <ArticleIcon />, path: '/bang-dieu-khien/tin-tuc' },
  { label: 'Admin', icon: <SecurityIcon />, path: '/bang-dieu-khien/nhan-vien' },
  { label: 'Phật tử', icon: <PeopleIcon />, path: '/bang-dieu-khien/phat-tu' },
  { label: 'Settings', icon: <SettingsIcon />, path: '/bang-dieu-khien/settings' },
]

export interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation()

  return (
    <Stack direction="row">
      <SideBar pathname={location.pathname} menu={menu} />

      <Box flexGrow={1}>
        <Box>{children}</Box>
      </Box>
    </Stack>
  )
}
