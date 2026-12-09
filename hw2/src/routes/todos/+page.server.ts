import { fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/server/db.ts";
const todos = db.collection('todos');

export async function load({ locals }) {
    // return to mainpage 
    if (!locals.user) {
        redirect(303, '/');
    }
    const items = await todos.find({ userId: locals.user.id, done: false }).sort({ createdAt: -1 }).toArray();
    //stringify objectid
    const todoList = items.map((t) => ({ id: t._id.toString(), txt: t.txt as string }));
    const catDocs = await db.collection('categories').find({ userId: locals.user.id }).toArray();
    const cats = catDocs.map((c) => c.name as string);
    return { todos: todoList, cats: cats };
}

export const actions = {

    //add a todo
    create: async ({ request, locals }) => {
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
    },
    //add category
    addCat: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        const Data = await request.formData();
        const name = String(Data.get('name') ?? '').trim();
        //validate on serv
        if (!name) {
            return fail(400, { error: ' Cannot be empty, please fill up all the fields' });
        }
        const exists = await db.collection('categories').findOne(
            {
                userId: locals.user.id,
                name: name
            }
        );
        if (exists) {
            return fail(400, { error: ' Category Exists' });
        }
        await db.collection('categories').insertOne(
            {
                userId: locals.user.id,
                name: name
            }
        );
    },
    //del category
    delCat: async ({ request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        const Data = await request.formData();
        const name = String(Data.get('name'));

        await db.collection('categories').deleteOne(
            {
                userId: locals.user.id,
                name: name
            }
        );

        await todos.updateMany(
            {
                userId: locals.user.id,
                category: name
            }, { $unset: { category: '' } }
        );
    }
}


