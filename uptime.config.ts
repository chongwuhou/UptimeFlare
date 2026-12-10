// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: '独立站监控状态页',
  links: [
    { link: 'https://www.tefite.com', label: '特菲特' },
    { link: 'https://www.sky-filter.com', label: '天空过滤' },
    { link: 'https://www.topspool.com', label: 'Topspool' },
    { link: 'https://www.filterdml.com', label: 'Filterdml' },
    { link: 'https://www.dmlfilter.com', label: 'Dmlfilter' },
    { link: 'https://999.tefilter.com', label: 'Tefilter (999)' },
    { link: 'https://www.tefilter.com', label: 'Tefilter' },
    { link: 'https://www.zztal-tech.com', label: 'Zztal-tech' },
    { link: 'https://www.fermenttank.com', label: 'Fermenttank' },
    { link: 'https://www.adssay.com', label: 'Adssay' },
    { link: 'https://www.spresearchcenter.com', label: 'S&P Research' },
    { link: 'https://www.splabcenter.com', label: 'Splabcenter' },
    { link: 'https://www.xuyibottles.com', label: 'Xuyibottles' },
    { link: 'https://www.leyamould.com', label: 'Leyamould' },
  ],
}

// PushPlus token：在 pushplus.plus「一对一推送」页面复制
const PUSHPLUS_TOKEN = '09b537575c7440b4951a947c0b721c50'

const workerConfig: WorkerConfig = {
  // Match the stable server-rendered homepage title, preserving HTML entities.
  // Topspool has a generic title ("topspool -"); retain its unique homepage H1 instead.
  monitors: [
    { id: 'tefite', name: '特菲特 (www.tefite.com)', method: 'GET', target: 'https://www.tefite.com', statusPageLink: 'https://www.tefite.com', expectedCodes: [200], timeout: 10000, responseKeyword: "特菲特过滤" },
    { id: 'sky_filter', name: '天空过滤 (www.sky-filter.com)', method: 'GET', target: 'https://www.sky-filter.com', statusPageLink: 'https://www.sky-filter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "新乡市天空过滤" },
    { id: 'topspool', name: 'Topspool (www.topspool.com)', method: 'GET', target: 'https://www.topspool.com', statusPageLink: 'https://www.topspool.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Demalong Spool" },
    { id: 'filterdml', name: 'Filterdml (www.filterdml.com)', method: 'GET', target: 'https://www.filterdml.com', statusPageLink: 'https://www.filterdml.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Industrial Filter Manufacturer" },
    { id: 'dmlfilter', name: 'Dmlfilter (www.dmlfilter.com)', method: 'GET', target: 'https://www.dmlfilter.com', statusPageLink: 'https://www.dmlfilter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Henan Demalong Filtration" },
    { id: 'tefilter_999', name: 'Tefilter 999 (999.tefilter.com)', method: 'GET', target: 'https://999.tefilter.com', statusPageLink: 'https://999.tefilter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Henan Demalong Filtration" },
    { id: 'tefilter_www', name: 'Tefilter (www.tefilter.com)', method: 'GET', target: 'https://www.tefilter.com', statusPageLink: 'https://www.tefilter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Henan Tefilter" },
    { id: 'zztal_tech', name: 'Zztal-tech (www.zztal-tech.com)', method: 'GET', target: "https://zztal-tech.com/", statusPageLink: 'https://www.zztal-tech.com', expectedCodes: [200], timeout: 10000, responseKeyword: "zztal-tech" },
    { id: 'fermenttank', name: 'Fermenttank (www.fermenttank.com)', method: 'GET', target: 'https://www.fermenttank.com', statusPageLink: 'https://www.fermenttank.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Fengxian Technology" },
    { id: 'adssay', name: 'Adssay (www.adssay.com)', method: 'GET', target: "https://adssay.com/", statusPageLink: 'https://www.adssay.com', expectedCodes: [200], timeout: 10000, responseKeyword: "Adssay数字营销" },
    { id: 'spresearchcenter', name: 'S&P Research (www.spresearchcenter.com)', method: 'GET', target: "https://spresearchcenter.com/", statusPageLink: 'https://www.spresearchcenter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "S&amp;P Reasearch - Tirzepatide, MGF, HMG Peptides Supplier | Research Chemicals Export" },
    { id: 'splabcenter', name: 'Splabcenter (www.splabcenter.com)', method: 'GET', target: "https://splabcenter.com/", statusPageLink: 'https://www.splabcenter.com', expectedCodes: [200], timeout: 10000, responseKeyword: "S&amp;P Lab -" },
    { id: 'xuyibottles', name: 'Xuyibottles (www.xuyibottles.com)', method: 'GET', target: "https://xuyibottles.com/", statusPageLink: 'https://www.xuyibottles.com', expectedCodes: [200], timeout: 10000, responseKeyword: "XUYI" },
    { id: 'leyamould', name: 'Leyamould (www.leyamould.com)', method: 'GET', target: 'https://www.leyamould.com', statusPageLink: 'https://www.leyamould.com', expectedCodes: [200], timeout: 10000, responseKeyword: "LEYA MOULD" },
  ],
  notification: {
    webhook: [
      // 微信公众号推送
      {
        url: 'https://www.pushplus.plus/send',
        method: 'POST',
        payloadType: 'json',
        payload: {
          token: PUSHPLUS_TOKEN,
          title: '【独立站监控】网站状态变化',
          content: '$MSG',
          template: 'txt',
          channel: 'wechat',
        },
        timeout: 10000,
      },
      // 邮件推送（发到 PushPlus 个人中心绑定的邮箱，无需配置发信邮箱）
      {
        url: 'https://www.pushplus.plus/send',
        method: 'POST',
        payloadType: 'json',
        payload: {
          token: PUSHPLUS_TOKEN,
          title: '【独立站监控】网站状态变化',
          content: '$MSG',
          template: 'txt',
          channel: 'mail',
        },
        timeout: 10000,
      },
    ],
    timeZone: 'Asia/Shanghai',
    gracePeriod: 20,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
