import { ElMessage } from 'element-plus'

export const messager = {
  info: (msg: string) => ElMessage.info(msg),
  success: (msg: string) => ElMessage.success(msg),
  warning: (msg: string) => ElMessage.warning(msg),
  error: (msg: string) => ElMessage.error(msg),
}

export default messager
