<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
	let { data } = $props();
	const ses = authClient.useSession();
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
<p>Todos in DB: {data.testcnt}</p>
{#if $ses.data}
	<p>Logged in</p>
	<button onclick={() => authClient.signOut()}>out</button>
{:else}
	<button onclick={() => authClient.signIn.social({ provider: 'github' })}> github</button>
{/if}
