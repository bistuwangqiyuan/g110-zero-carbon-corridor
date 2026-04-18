/**
 * Number / currency / unit formatting utilities for zh-CN locale.
 * All financial figures in this project use 万元 / 亿元 conventions.
 */

const intl = new Intl.NumberFormat('zh-CN');
const intl2 = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatNumber(value: number, decimals = 0): string {
  if (decimals === 0) return intl.format(Math.round(value));
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * 中文货币：自动选择"万元 / 亿元"单位。
 * 输入单位约定：万元
 */
export function formatCurrencyCN(valueInWan: number): { value: string; unit: '万元' | '亿元' } {
  if (Math.abs(valueInWan) >= 10_000) {
    return { value: intl2.format(valueInWan / 10_000), unit: '亿元' };
  }
  return { value: formatNumber(valueInWan), unit: '万元' };
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * 千瓦时单位智能化：MWh → MWh / GWh / 亿千瓦时
 */
export function formatEnergy(valueInMWh: number): string {
  if (valueInMWh >= 100_000) {
    return `${(valueInMWh / 100_000).toFixed(2)} 亿千瓦时`;
  }
  if (valueInMWh >= 1_000) {
    return `${(valueInMWh / 1_000).toFixed(1)} GWh`;
  }
  return `${formatNumber(valueInMWh)} MWh`;
}

export function formatPower(valueInMW: number, peak = false): string {
  return `${formatNumber(valueInMW)} ${peak ? 'MWp' : 'MW'}`;
}

export function formatYears(years: number, decimals = 1): string {
  return `${years.toFixed(decimals)} 年`;
}

export function formatTons(value: number): string {
  if (value >= 10_000) return `${(value / 10_000).toFixed(2)} 万吨`;
  return `${formatNumber(value)} 吨`;
}

export function formatDistance(km: number, decimals = 1): string {
  return `${km.toFixed(decimals)} km`;
}
