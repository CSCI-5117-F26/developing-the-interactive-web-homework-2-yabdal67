<script lang="ts">
	import { resolve } from '$app/paths';
	let { data, form } = $props();
</script>

<h1>To-dos Page</h1>

<p>Categories:</p>
<form class="pure-form pure-g" action="?/addCat" method="POST">
	<div class="pure-u-3-4">
		<input class="pure-input-rounded" placeholder="New category" name="name" required />
	</div>
	<div class="pure-u-1-4">
		<button class="pure-button pure-button-primary">Add category</button>
	</div>
</form>
{#if data.cats.length > 0}
	<table class="pure-table pure-table-horizontal" style="width: 100%; border:none;">
		<tbody>
			{#each data.cats as c (c)}
				<tr>
					<td>
						<a href={resolve('/todos/[category]', { category: c })}>{c}</a>
					</td>
					<td style="text-align: right; padding-right: 0; margin-right: 0;">
						<form class="pure-form" action="?/delCat" method="POST" style="display: inline;">
							<input class="pure-input-rounded" type="hidden" name="name" value={c} />
							<button class="pure-button pure-button-primary"> Remove category </button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<p>Todo Tasks:</p>
<form class="pure-form pure-g" action="?/create" method="post">
	<div class="pure-u-3-4">
		<input class="pure-input-rounded" name="txt" placeholder="Add next TODO item" required />
	</div>
	<div class="pure-u-1-4" style="padding-right: 0; margin-right: 0;">
		<button class="pure-button pure-button-primary"> Add</button>
	</div>
</form>
{#if form?.error}
	<p class="error">{form.error}</p>
{/if}
{#if data.todos.length === 0}
	<p>Nothing to do yet</p>
{:else}
	<table
		class="pure-table pure-table-horizontal"
		style="border:none; width: 100%; table-layout:fixed;"
	>
		<tbody>
			{#each data.todos as todo (todo.id)}
				<tr>
					<td>
						<a class="preview" href={resolve('/todo/[id]', { id: todo.id })}>{todo.txt}</a>
					</td>
					<td style="width: 9em; text-align: right;">
						<form action="?/done" method="POST">
							<input type="hidden" name="id" value={todo.id} />
							<button class="pure-button">DONE!</button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<a href={resolve('/done')}>DONE TASKS PAGE</a>

<style>
	.preview {
		display: block;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
