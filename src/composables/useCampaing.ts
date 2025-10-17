import { ref } from 'vue'
export function useCampaign() {
  const campaign = ref(null)
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    campaign.value = params.get('utm_campaign') || localStorage.getItem('campaign')
    if (campaign.value) localStorage.setItem('campaign', campaign.value)
  }
  return { campaign }
}
