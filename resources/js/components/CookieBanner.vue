<template>
    <Transition name="fade">
        <div v-if="visible" class="fixed bottom-6 left-1/2 z-[9999] w-[95%] max-w-xl -translate-x-1/2">
            <div
                class="border border-neutral-800 bg-neutral-900/95 backdrop-blur rounded-2xl shadow-2xl overflow-hidden">

                <!-- Content -->
                <div class="p-6">

                    <!-- Top -->
                    <div class="flex items-start gap-4 mb-5">

                        <!-- Cookie Placeholder -->
                        <div
                            class="flex items-center justify-center h-14 w-14 rounded-xl bg-neutral-800 border border-neutral-700 shrink-0">
                            🍪
                        </div>

                        <div>
                            <h2 class="text-white text-lg font-semibold mb-2">
                                Cookies & Datenschutz
                            </h2>

                            <p class="text-neutral-400 text-sm leading-relaxed">
                                Mit deiner Zustimmung nutzen wir Google Analytics, um zu verstehen, wie PetriLog genutzt wird. PetriLog funktioniert auch vollständig, wenn du ablehnst.
                            </p>
                            <p v-if="current" class="mt-2 text-sm text-neutral-300">
                                Deine aktuelle Wahl: <strong>{{ current === 'accepted' ? 'Akzeptiert' : 'Abgelehnt' }}</strong>
                            </p>
                        </div>

                    </div>

                    <!-- Buttons: bewusst identisch gestaltet, damit keine Auswahl hervorgehoben wird -->
                    <div class="flex flex-col gap-3 sm:flex-row">
                        <button v-for="choice in choices" :key="choice.label" type="button" @click="choice.action"
                            class="flex-1 rounded-xl bg-primary-500 px-4 py-3 text-base font-medium text-white shadow-sm transition hover:bg-primary-600">
                            {{ choice.label }}
                        </button>
                    </div>

                    <!-- Footer -->
                    <div class="mt-4 text-xs text-neutral-500 text-center">
                        Mehr Infos findest du in der <a href="/privacy-policy" class="text-brand underline">Datenschutzerklärung</a>.
                    </div>

                </div>

            </div>
        </div>
    </Transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initAnalytics, removeAnalytics } from '@/google.js'
import { getConsent, saveConsent, onOpenCookieSettings } from '@/cookieConsent.js'

const visible = ref(false)
const current = ref(null)

const choices = [
    { label: 'Ablehnen', action: reject },
    { label: 'Akzeptieren', action: accept },
]

let stopListening = null

onMounted(() => {
    current.value = getConsent()

    if (current.value === 'accepted') {
        initAnalytics()
    } else if (!current.value) {
        visible.value = true
    }

    stopListening = onOpenCookieSettings(() => {
        current.value = getConsent()
        visible.value = true
    })
})

onBeforeUnmount(() => stopListening?.())

function accept() {
    saveConsent('accepted')
    initAnalytics()
    visible.value = false
}

function reject() {
    const withdrawn = getConsent() === 'accepted'

    saveConsent('rejected')
    removeAnalytics()
    visible.value = false

    // Ein bereits geladenes Analytics-Script lässt sich nur durch Neuladen vollständig entfernen.
    if (withdrawn) window.location.reload()
}
</script>