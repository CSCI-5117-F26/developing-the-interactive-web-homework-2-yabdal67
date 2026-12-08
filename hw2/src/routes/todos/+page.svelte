<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	async function signOut() {
		await authClient.signOut();
		goto(resolve('/'));
	}
</script>

<h1>To-dos Page</h1>
<button onclick={signOut}> Sing out </button>
