// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: '独立站监控状态页',
  // Links shown at the header of your status page, could set `highlight` to `true`
  links: [
    { link: 'https://www.tefite.com', label: '特菲特' },
    { link: 'https://www.sky-filter.com', label: '天空过滤' },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all your monitors here
  monitors: [
    {
      id: 'tefite',
      name: '特菲特 (www.tefite.com)',
      method: 'GET',
      target: 'https://www.tefite.com',
      tooltip: '特菲特官网',
      statusPageLink: 'https://www.tefite.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'sky_filter',
      name: '天空过滤 (www.sky-filter.com)',
      method: 'GET',
      target: 'https://www.sky-filter.com',
      tooltip: '天空过滤官网',
      statusPageLink: 'https://www.sky-filter.com',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
  // [Optional] Notification settings
  notification: {
    webhook: {
      // TODO: 把下面这行换成你自己的 Webhook 地址
      url: 'https://YOUR_WEBHOOK_URL_HERE',
      payloadType: 'json',
      payload: {
        text: '$MSG',
      },
      timeout: 10000,
    },
    timeZone: 'Asia/Shanghai',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
