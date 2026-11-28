<script setup lang="ts">
import { ref, watch } from 'vue'
import SearchBar from './SearchBar.vue'
import TodosContainer from './TodosContainer.vue'
import { globals } from '../main.ts'
const substring = ref('')
const substringSet = (value: string) => {
	substring.value = value
}
const substringGet = () => {
	return substring.value
}

const todosRaw = ref([] as { cmp: boolean; cont: string }[])

const todosFilteredUnchecked = ref(
	[] as { id: number; cmp: boolean; cont: string }[]
)
const todosFilteredChecked = ref(
	[] as { id: number; cmp: boolean; cont: string }[]
)

const filterTodos = () => {
	const sbs = substring.value.replace(/[\W_]+/g, ' ')
	{
		const toAddList = [] as { id: number; cmp: boolean; cont: string }[]
		for (let i = 0; i < todosRaw.value.length; i++) {
			if (
				!todosRaw.value[i].cmp ||
				(sbs &&
					!todosRaw.value[i].cont
						.replace(/[\W_]+/g, ' ')
						.toLowerCase()
						.includes(sbs))
			)
				continue
			toAddList.push({
				id: i,
				cmp: todosRaw.value[i].cmp,
				cont: todosRaw.value[i].cont
			})
		}
		todosFilteredUnchecked.value = toAddList
	}
	{
		const toAddList = [] as { id: number; cmp: boolean; cont: string }[]
		for (let i = 0; i < todosRaw.value.length; i++) {
			if (
				todosRaw.value[i].cmp ||
				(sbs &&
					!todosRaw.value[i].cont
						.replace(/[\W_]+/g, ' ')
						.toLowerCase()
						.includes(sbs))
			)
				continue
			toAddList.push({
				id: i,
				cmp: todosRaw.value[i].cmp,
				cont: todosRaw.value[i].cont
			})
		}
		todosFilteredChecked.value = toAddList
	}
}

watch(substring, () => {
	filterTodos()
})
watch(
	todosRaw,
	() => {
		window.localStorage.setItem('todos', JSON.stringify(todosRaw.value))
		filterTodos()
	},
	{ deep: true }
)

{
	let str = window.localStorage.getItem('todos')
	if (str == null) str = ''
	if (str.trim() == '') window.localStorage.setItem('todos', '[]')
	else {
		let tmp
		try {
			tmp = JSON.parse(str)
			todosRaw.value = tmp
		} catch (e) {
			console.log(e)
			window.localStorage.setItem('todos', '[]')
		}
	}
}

const markTodo = (id: number) => {
	todosRaw.value[id].cmp = true
}

const unmarkTodo = (id: number) => {
	todosRaw.value[id].cmp = false
}

const textareaTrigger = (evt: KeyboardEvent) => {
	if (evt.keyCode == 13 && !evt.shiftKey) {
		evt.preventDefault()
		const tmp = window.localStorage.getItem('editIndex')
		const id_ = parseInt(tmp === null ? '' : tmp)
		if (globals.editorTextarea().value.replace(/^\s+|\s+$/g, '') == '') {
			if (id_ >= 0) todosRaw.value.splice(id_, 1)
		} else {
			if (id_ >= 0)
				todosRaw.value[id_].cont = globals.editorTextarea().value
			else
				todosRaw.value.push({
					cmp: false,
					cont: globals.editorTextarea().value
				})
		}
		globals.editorDialog().close()
		return true
	}
}

let once = true
const editTodo = (id: number) => {
	if (once) {
		once = false
		globals.editorTextarea().addEventListener('keypress', textareaTrigger)
	}
	window.localStorage.setItem('editIndex', String(id))
	if (id < 0) globals.editorTextarea().value = ''
	else globals.editorTextarea().value = todosRaw.value[id].cont
	globals.editorDialog().showModal()
}
</script>

<template>
	<SearchBar @substring-get="substringGet" @substring-set="substringSet" />
	<TodosContainer
		:todos-filtered-checked="todosFilteredChecked"
		:todos-filtered-unchecked="todosFilteredUnchecked"
		@mark-todo="markTodo"
		@unmark-todo="unmarkTodo"
		@edit-todo="editTodo"
	/>
	<div>
		<dialog id="editorDialog">
			<label class="lablel" for="editorTextarea"
				>Введите название нового помысла чтобы добавить или измените
				существующий. Сотрите всё что-бы удалить.</label
			>
			<textarea
				id="editorTextarea"
				class="field"
				placeholder="новый помысел"
			></textarea>
		</dialog>
		<button
			class="button button-element"
			aria-label="новый помысел"
			@click="editTodo(-1)"
		>
			+
		</button>
	</div>
</template>
