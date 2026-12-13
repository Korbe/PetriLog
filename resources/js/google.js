const GA_ID = 'G-54ZZQRJ2RT'

// Widerruf: Messung sofort stoppen und die von Google Analytics gesetzten Cookies löschen.
export function removeAnalytics() {
    window[`ga-disable-${GA_ID}`] = true

    // Analytics setzt seine Cookies auf der höchstmöglichen Domain – daher alle Ebenen durchgehen.
    const parts = window.location.hostname.split('.')
    const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)

    document.cookie.split('; ')
        .map((cookie) => cookie.split('=')[0])
        .filter((name) => name === '_ga' || name.startsWith('_ga_'))
        .forEach((name) => ['', ...domains].forEach((domain) => {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
        }))
}

export function initAnalytics() {
    // Eine frühere Ablehnung in dieser Sitzung wieder aufheben
    window[`ga-disable-${GA_ID}`] = false

    if (window.gtag)
        return;
    // Script laden
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`

    document.head.appendChild(script)

    // Google Analytics Setup
    window.dataLayer = window.dataLayer || []
    function gtag() {
        window.dataLayer.push(arguments)
    }
    window.gtag = gtag

    gtag('js', new Date())

    gtag('config', GA_ID, {
        anonymize_ip: true
    })
}
