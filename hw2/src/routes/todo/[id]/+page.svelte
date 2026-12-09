<script lang="ts">
	import { resolve } from '$app/paths';
	let { data, form } = $props();
</script>

<h1>Task Todo Page</h1>
<form action="?/save" method="post">
	<textarea name="txt" rows="10">{data.todo.txt}</textarea>
	<button class="pure-button"> Save</button>
</form>
{#if form?.saved}
	<p>Saved!</p>
{/if}
{#if form?.error}
	<p class="error">{form.error}</p>
{/if}
{#if !data.todo.done}
	<form action="?/done" method="POST">
		<button class="pure-button">DONE!</button>
	</form>
{/if}

<a href={resolve('/todos')}>Back to TODOs</a>

<style>
	textarea {
		display: block;
		width: 100%;
	}
</style>
