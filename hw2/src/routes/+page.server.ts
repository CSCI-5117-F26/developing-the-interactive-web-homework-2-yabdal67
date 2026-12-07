import {db} from '#lib/server/db.ts'

export async function load() {
    const testcnt = await db.collection('hw2todo').countDocuments();
    return {testcnt};
}