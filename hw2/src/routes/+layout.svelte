<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { authClient } from '#lib/auth-client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	let { data, children }: LayoutProps = $props();
	async function signOut() {
		await authClient.signOut();
		goto(resolve('/'));
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if data.user}
	<div class="home-menu pure-menu pure-menu-horizontal">
		<a href={resolve('/todos')} class="pure-menu-heading">THE TODO APP</a>
		<ul class="pure-menu-list">
			<li class="pure-menu-item">
				<a href={resolve('/todos')} class="pure-menu-link">To-dos</a>
			</li>
			<li class="pure-menu-item">
				<a href={resolve('/done')} class="pure-menu-link">Done</a>
			</li>
			<li class="pure-menu-item">
				<button class="pure-button" onclick={signOut}>Log Out</button>
			</li>
		</ul>
	</div>
{/if}
<main class="content">
	{@render children()}
</main>
