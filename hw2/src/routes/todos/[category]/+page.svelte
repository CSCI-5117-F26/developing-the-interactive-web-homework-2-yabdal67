<script lang="ts">
	import { resolve } from '$app/paths';
	let { data, form } = $props();
</script>

<h1>To-dos: {data.cat}</h1>

<form action="?/create" method="post">
	<input name="txt" placeholder="Add next TODO item" required />
	<button class="pure-button"> Add</button>
</form>
{#if form?.error}
	<p class="error">{form.error}</p>
{/if}
{#if data.todos.length === 0}
	<p>Nothing to do yet</p>
{:else}
	<ul class="list">
		{#each data.todos as todo (todo.id)}
			<li>
				<form action="?/done" method="POST">
					<input type="hidden" name="id" value={todo.id} />
					<button class="pure-button">DONE!</button>
				</form>
				<a class="preview" href={resolve('/todo/[id]', { id: todo.id })}>{todo.txt}</a>
			</li>
		{/each}
	</ul>
{/if}
<a href={resolve('/done/[category]', { category: data.cat })}>DONE {data.cat}</a>
<a href={resolve('/todos')}>ALL TODOs</a>

<style>
	.preview {
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	li {
		display: flex;
		align-items: center;
	}
</style>
