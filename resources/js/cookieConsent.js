// Cookie-Einwilligung: gespeicherte Wahl und erneutes Öffnen des Banners (Footer, Datenschutzerklärung).
const STORAGE_KEY = 'cookie-consent'
const OPEN_EVENT = 'petrilog:cookie-settings'

export const getConsent = () => localStorage.getItem(STORAGE_KEY)
export const saveConsent = (value) => localStorage.setItem(STORAGE_KEY, value)

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))

export function onOpenCookieSettings(callback) {
    window.addEventListener(OPEN_EVENT, callback)
    return () => window.removeEventListener(OPEN_EVENT, callback)
}
