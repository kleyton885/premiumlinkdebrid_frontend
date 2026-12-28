export interface GuestGeneratedLink {
  original_link?: string
  generated_link?: string
  pname?: string
  psize?: number | string
  timestamp?: string
  host?: string
  timestamp_unix?: number
}

export interface GuestInfo {
  user_account_type?: string
  daily_links_limit?: number
  daily_links_generated?: number
  daily_traffic_limit?: number
  daily_traffic_used?: number
  daily_traffic_left?: number
  links_generated?: GuestGeneratedLink[]
}

export function useGuestInfo () {
  const info = useState<GuestInfo | null>('guest-info', () => null)
  const pending = useState<boolean>('guest-info-pending', () => false)
  const loaded = useState<boolean>('guest-info-loaded', () => false)

  async function refresh () {
    if (pending.value) {
      return
    }
    pending.value = true

    try {
      const res = await $fetch<{ data?: GuestInfo }>('/api/user_info', { ignoreResponseError: true })

      if (res && typeof res === 'object' && res.data) {
        info.value = res.data
        loaded.value = true
      }
    } catch {
      // Quota info is advisory only; keep the previous value.
    } finally {
      pending.value = false
    }
  }

  return { info, pending, loaded, refresh }
}
