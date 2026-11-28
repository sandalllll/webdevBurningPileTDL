<script setup lang="ts">
import { computed } from 'vue'
const emit = defineEmits(['substringSet', 'substringGet'])
const substring = computed({
	get() {
		return emit('substringGet')
	},
	set(newValue) {
		emit('substringSet', newValue)
	}
})
</script>

<template>
	<div>
		<label class="lablel" for="searchBar"
			>Введите название помысла чтобы найти его.</label
		>
		<input
			id="searchBar"
			v-model="substring"
			type="text"
			class="field field-element"
			placeholder="найти"
		/>
	</div>
</template>
