<script lang="ts">
	import { resolve } from '$app/paths';
	let { data, form } = $props();
</script>

<h1>Done: {data.cat}</h1>

{#if data.todos.length === 0}
	<p>Nothing done yet</p>
{:else}
	<ul class="list">
		{#each data.todos as todo (todo.id)}
			<li>
				<a class="preview" href={resolve('/todo/[id]', { id: todo.id })}>{todo.txt}</a>
			</li>
		{/each}
	</ul>
{/if}
<a href={resolve('/todos/[category]', { category: data.cat })}>Back to {data.cat}</a>
<a href={resolve('/todos')}>Back to TODOs</a>

<style>
	.preview {
		display: block;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-decoration: line-through;
	}
</style>
