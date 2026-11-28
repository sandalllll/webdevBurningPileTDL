<script setup lang="ts">
import { ref, watch } from 'vue'
import { globals } from '../main.ts'
const themeSwitchState = ref(false)
watch(themeSwitchState, (newState) => {
	if (newState) {
		window.localStorage.setItem('theme', 'd')
		globals.theHtml().setAttribute('data-theme', 'dark')
	} else {
		window.localStorage.setItem('theme', 'b')
		globals.theHtml().setAttribute('data-theme', 'bright')
	}
})
if (window.localStorage.getItem('theme') == 'd') themeSwitchState.value = true
</script>

<template>
	<div>
		2026<br />
		Полночь?<input
			id="themeCheckbox"
			v-model="themeSwitchState"
			type="checkbox"
		/>
		<label class="lablel" for="themeCheckbox"
			>Нажмите что-бы сменить тему.</label
		>
	</div>
</template>
