import { redirect } from "@sveltejs/kit";
import { db } from "#lib/server/db.ts";
const todos = db.collection('todos');

export async function load({ params, locals }) {
    // return to mainpage 
    if (!locals.user) {
        redirect(303, '/');
    }
    const items = await todos.find({ userId: locals.user.id, done: true, category: params.category }).sort({ createdAt: -1 }).toArray();
    //stringify objectid
    const todoList = items.map((t) => ({ id: t._id.toString(), txt: t.txt as string }));
    return { todos: todoList, cat: params.category };
}

