import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('env', {
  isDesktop: true,
})