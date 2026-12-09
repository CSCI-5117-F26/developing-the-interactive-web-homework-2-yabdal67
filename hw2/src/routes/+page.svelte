<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
</script>

<div class="splash-container">
	<div class="splash">
		<h1 class="splash-head">Welcome to "THE TODO APP"</h1>
		<p class="splash-subhead">Not just another todo app</p>
		<button
			class="pure-button pure-button-primary"
			onclick={() => authClient.signIn.social({ provider: 'github', callbackURL: '/todos' })}
		>
			Sign in with GitHub
		</button>
	</div>
</div>
