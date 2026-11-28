<script setup lang="ts">
defineProps({
	todosFilteredChecked: {
		type: Array,
		required: true
	},
	todosFilteredUnchecked: {
		type: Array,
		required: true
	}
})
const emit = defineEmits(['markTodo', 'unmarkTodo', 'editTodo'])
const handleMark = (id: number) => {
	emit('markTodo', id)
}
const handleUnmark = (id: number) => {
	emit('unmarkTodo', id)
}
const handleEdit = (id: number) => {
	emit('editTodo', id)
}
</script>

<template>
	<div
		v-for="item in todosFilteredChecked as { id: number; cont: string }[]"
		:key="item.id"
	>
		<div class="js-todo js-todo-outer">
			<button
				class="js-todo js-todo-inner js-todo-inner--side"
				aria-label="приметить помысел: {{ item.cont }}"
				@click="handleMark(item.id)"
			>
				❎
			</button>
			<div class="js-todo js-todo-inner js-todo-inner--center">
				{{ item.cont }}
			</div>
			<button
				class="js-todo js-todo-inner js-todo-inner--side"
				aria-label="изменить помысел: {{ item.cont }}"
				@click="handleEdit(item.id)"
			>
				🖉
			</button>
		</div>
	</div>
	<div
		v-for="item in todosFilteredUnchecked as { id: number; cont: string }[]"
		:key="item.id"
	>
		<div class="js-todo js-todo-outer">
			<button
				class="js-todo js-todo-inner js-todo-inner--side"
				aria-label="возвратить помысел: {{ item.cont }}"
				@click="handleUnmark(item.id)"
			>
				✅
			</button>
			<div class="js-todo js-todo-inner js-todo-inner--center">
				<s>{{ item.cont }}</s>
			</div>
			<button
				class="js-todo js-todo-inner js-todo-inner--side"
				aria-label="изменить помысел: {{ item.cont }}"
				@click="handleEdit(item.id)"
			>
				🖉
			</button>
		</div>
	</div>
</template>
