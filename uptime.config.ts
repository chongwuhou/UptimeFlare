// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: '独立站监控状态页',
  // Links shown at the header of your status page, could set `highlight` to `true`
  links: [
    { link: 'https://tefite.com', label: '特菲特' },
    { link: 'https://sky-filter.com', label: '天空过滤' },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all your monitors here
  monitors: [
    {
      id: 'tefite',
      name: '特菲特 (tefite.com)',
      method: 'GET',
      target: 'https://tefite.com',
      tooltip: '特菲特官网',
      statusPageLink: 'https://tefite.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'sky_filter',
      name: '天空过滤 (sky-filter.com)',
      method: 'GET',
      target: 'https://sky-filter.com',
      tooltip: '天空过滤官网',
      statusPageLink: 'https://sky-filter.com',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
  // [Optional] Notification settings
  notification: {
    webhook: {
      // TODO: 把下面这行换成你自己的 Webhook 地址
      url: 'https://YOUR_WEBHOOK_URL_HERE',
      // 大多数自定义接口用 JSON 格式接收,如果你的接口要求不同,告诉我再调整
      payloadType: 'json',
      payload: {
        // $MSG 会被自动替换为可读的故障/恢复通知文本
        text: '$MSG',
      },
      timeout: 10000,
    },
    // 时区用于通知消息里的时间显示
    timeZone: 'Asia/Shanghai',
    // 宽限期:连续失败多少分钟后才发通知,避免网络抖动造成的误报
    gracePeriod: 5,
  },
}

// 当前没有维护计划,留空即可
const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
