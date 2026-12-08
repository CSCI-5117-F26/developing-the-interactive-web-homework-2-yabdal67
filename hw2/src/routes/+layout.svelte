<script lang="ts">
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
	<nav class="nav">
		<a href={resolve('/todos')}>To-dos</a>
		<a href={resolve('/done')}>Done</a>
		<button class="pure-button" onclick={signOut}>Log Out</button>
	</nav>
{/if}

{@render children()}
