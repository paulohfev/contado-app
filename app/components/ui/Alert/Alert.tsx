'use client'

import { Alert as MUIAlert, AlertProps as MUIAlertProps } from '@mui/material'

export type AlertProps = MUIAlertProps

const Alert: React.FC<AlertProps> = (props) => {
  return <MUIAlert {...props} />
}

export default Alert
