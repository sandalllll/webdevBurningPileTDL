<script setup lang="ts">
import ThemeToggle from './../components/ThemeToggle.vue'
import { ref, toRaw } from 'vue'
import { useUserStore } from './../stores/useUserStore'
import { useTodoStore } from './../stores/useTodoStore'
const userStore = useUserStore() as {
	ud: {
		current: string
		users: { [key: string]: { password: string; email: string } }
	}
}
const todoStore = useTodoStore() as {
	tds: { [key: string]: { cmp: boolean; cnt: string }[] }
}
const lgn = ref('')
const eml = ref('')
const pswd = ref('')
const pswd2 = ref('')
const failMsg = ref('')
const trySig = () => {
	const login = toRaw(lgn.value)
	if (login == '') {
		failMsg.value = 'нужен логин'
		return
	}
	if (login.includes(' ')) {
		failMsg.value = 'пробелы в логине нельзя'
		return
	}
	if (userStore.ud.users[login] !== undefined) {
		failMsg.value = 'такой логин уже есть'
		return
	}
	const email = toRaw(eml.value).trim()
	if (email.includes(' ') || (email.match(/@/g) || []).length != 1) {
		failMsg.value = 'такая почта явно не существует'
		return
	}
	const password = toRaw(pswd.value)
	if (password.length < 7) {
		failMsg.value = 'пароль должен быть длиннее 6 символов'
		return
	}
	const password2 = toRaw(pswd2.value)
	if (password != password2) {
		failMsg.value = 'пароли не совпадают'
		return
	}
	const tmp = todoStore as unknown as {
		$patch: (
			f: (x: {
				tds: { [key: string]: { cmp: boolean; cnt: string }[] }
			}) => void
		) => void
	}
	tmp.$patch(
		(state: {
			tds: { [key: string]: { cmp: boolean; cnt: string }[] }
		}) => {
			state.tds[login] = []
		}
	)
	const tmp2 = userStore as unknown as {
		$patch: (
			f: (x: {
				ud: {
					current: string
					users: {
						[key: string]: { password: string; email: string }
					}
				}
			}) => void
		) => void
	}
	tmp2.$patch(
		(state: {
			ud: {
				current: string
				users: { [key: string]: { password: string; email: string } }
			}
		}) => {
			state.ud.users[login] = { password: password, email: email }
		}
	)
	window.location.href =
		window.location.href.substring(0, window.location.href.length - 6) +
		'login'
}
</script>

<template>
	<link rel="stylesheet" href="src/style.css" />
	<main class="main">
		<div class="head">Регестрация</div>
		<div class="list-base">
			<div class="list list-outer">
				<div class="list">
					<router-link to="/login">(назад)</router-link><br />
					Логин<br />
					<input v-model="lgn" /><br />
					Почта<br />
					<input v-model="eml" /><br />
					Пароль<br />
					<input v-model="pswd" type="password" /><br />
					Пароль (повтор)<br />
					<input v-model="pswd2" type="password" /><br />
					<button @click="trySig()">зарегестрироваться</button>
					<br />{{ failMsg }}
				</div>
			</div>
		</div>
		<ThemeToggle />
	</main>
</template>
