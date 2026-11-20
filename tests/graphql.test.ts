import assert from "node:assert/strict";
process.env.API_URL = "http://127.0.0.1:8000";
const { gql, GraphQLRequestError } = await import("../lib/graphql.ts");
const realFetch = globalThis.fetch;
const query = `{ student(id: 2) { name } }`;
try {
  globalThis.fetch = async () => new Response(JSON.stringify({data:{student:{name:"Daniyar Bekov"}}}), {status:200});
  assert.equal((await gql<{student:{name:string}}>(query)).student.name,"Daniyar Bekov");
  globalThis.fetch = async () => new Response(JSON.stringify({data:null,errors:[{message:"Cannot query field 'titel' on type 'Course'."}]}),{status:200});
  await assert.rejects(()=>gql(query), GraphQLRequestError);
  console.log("HTTP 200 + errors -> GraphQLRequestError (cause preserved)");
  // Reproduce the lab's deliberately broken helper without altering production code.
  async function brokenGql() { const res = await fetch("http://example.test"); if(!res.ok) throw new Error("HTTP error"); return (await res.json()).data; }
  await assert.rejects(async()=>{const {student}=await brokenGql();return student;},TypeError);
  console.log("Missing errors check -> TypeError while destructuring null");
  globalThis.fetch = async () => { throw new TypeError("fetch failed"); };
  await assert.rejects(()=>gql(query),/fetch failed/);
  console.log("Unavailable API -> TypeError: fetch failed");
  globalThis.fetch = async () => new Response("Unavailable",{status:503});
  await assert.rejects(()=>gql(query),/API error: 503/);
  console.log("4 client scenarios passed");
} finally { globalThis.fetch=realFetch; }
