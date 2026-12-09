import { fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/server/db.ts";
const todos = db.collection('todos');

export async function load({ params, locals }) {
    // return to mainpage 
    if (!locals.user) {
        redirect(303, '/');
    }
    const items = await todos.find({ userId: locals.user.id, done: false, category: params.category }).sort({ createdAt: -1 }).toArray();
    //stringify objectid
    const todoList = items.map((t) => ({ id: t._id.toString(), txt: t.txt as string }));
    return { todos: todoList, cat: params.category };
}

export const actions = {

    //add a todo in this cat
    create: async ({ params, request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        const Data = await request.formData();
        const txt = String(Data.get('txt') ?? '').trim();
        //validate on serv
        if (!txt) {
            return fail(400, { error: ' Cannot be empty, please fill up all the fields' });
        }
        await todos.insertOne(
            {
                userId: locals.user.id, txt,
                done: false,
                category: params.category,
                createdAt: new Date()
            }
        );
    },
    //mark a todo done
    done: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        const Data = await request.formData();
        const id = String(Data.get('id'));
        if (!ObjectId.isValid(id)) {
            return fail(400, { error: 'Something wrong with ID' });
        }
        // doc at https://www.mongodb.com/docs/manual/reference/operator/update/set/ 
        await todos.updateOne(
            {
                _id: new ObjectId(id),
                userId: locals.user.id
            }, { $set: { done: true } }
        );
    }
}


