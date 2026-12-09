import { error, fail, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/server/db.ts";
const todos = db.collection('todos');

export async function load({ params, locals }) {
    // return to mainpage 
    if (!locals.user) {
        redirect(303, '/');
    }
    const t = await findTodo(params.id, locals.user.id)
    const catDocs = await db.collection("categories").find({ userId: locals.user.id }).toArray();
    const cats = catDocs.map((c) => c.name as string);
    return {
        todo: { id: t._id.toString(), txt: t.txt as string, done: t.done as boolean, category: (t.category as string) ?? '' },
        cats: cats
    };
}
export const actions = {
    //save edits
    save: async ({ params, request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        await findTodo(params.id, locals.user.id)
        const Data = await request.formData();
        const txt = String(Data.get('txt') ?? '').trim();
        //validate on serv
        if (!txt) {
            return fail(400, { error: ' Cannot be empty, please fill up all the fields' });
        }
        await todos.updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id
            }, { $set: { txt: txt } });
        return { saved: true };

    },
    //mark a todo done
    done: async ({ params, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        await findTodo(params.id, locals.user.id)
        // doc at https://www.mongodb.com/docs/manual/reference/operator/update/set/ 
        await todos.updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id
            }, { $set: { done: true } }
        );
    },
    //change category
    setCat: async ({ params, request, locals }) => {
        if (!locals.user) {
            redirect(303, '/');
        }
        await findTodo(params.id, locals.user.id)
        const Data = await request.formData();
        const name = String(Data.get('category'));
        await todos.updateOne(
            {
                _id: new ObjectId(params.id),
                userId: locals.user.id
            }, { $set: { category: name } });
        return { saved: true };
    }
}
async function findTodo(id, userId) {
    if (!ObjectId.isValid(id)) {
        return error(404, 'Todo Does Not Exist');
    };
    const todo = await todos.findOne({ _id: new ObjectId(id), userId: userId });
    if (!todo) {
        error(404, 'Todo not Found')
    }
    return todo;
}

