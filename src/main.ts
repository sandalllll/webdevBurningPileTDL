import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import './style.css'
import App from './App.vue'
import { router } from './router/index.ts'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
let theHtml: HTMLElement = null as unknown as HTMLElement
let editorDialog: HTMLDialogElement = null as unknown as HTMLDialogElement
let editorTextarea: HTMLTextAreaElement = null as unknown as HTMLTextAreaElement
export const globals = {
	theHtml: function (): HTMLElement {
		return theHtml
	},
	editorDialog: function (): HTMLDialogElement {
		return editorDialog
	},
	editorTextarea: function (): HTMLTextAreaElement {
		return editorTextarea
	}
}
createApp(App).use(router).use(pinia).mount('#app')
setTimeout(() => {
	theHtml = document.getElementById('theHtml') as HTMLElement
	editorDialog = document.getElementById('editorDialog') as HTMLDialogElement
	editorTextarea = document.getElementById(
		'editorTextarea'
	) as HTMLTextAreaElement

	//page min height fix
	addEventListener('scroll', (event: Event) => {
		if (theHtml === null) return
		const target = event.currentTarget as HTMLElement
		const scrollTop = target.scrollTop
		if (scrollTop) theHtml.className = 'js-htmlstat'
		else theHtml.className = 'js-htmldyn'
	})
	const resizeObserver = new ResizeObserver(() => {
		if (theHtml === null) return
		if (theHtml.scrollTop == 0) theHtml.className = 'js-htmlstat'
	})
	resizeObserver.observe(theHtml)
}, 50)
