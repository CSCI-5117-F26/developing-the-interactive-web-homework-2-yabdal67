<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
</script>

<h1>Welcome to "THE TODO APP"</h1>
<p>Not just another todo app</p>
<button onclick={() => authClient.signIn.social({ provider: 'github' })}>
	Sing in with GitHub
</button>
