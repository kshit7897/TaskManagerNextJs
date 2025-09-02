// src/app/api/tasks/route.ts
import { NextResponse } from "next/server";

type Task = { id: number; title: string; completed: boolean };

let tasks: Task[] = [
  { id: 1, title: "Learn Next.js", completed: false },
  { id: 2, title: "Build Task Manager", completed: true },
];

// GET
export async function GET() {
  return NextResponse.json(tasks);
}

// POST
export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.title)
      return NextResponse.json({ error: "Missing title" }, { status: 400 });
    const newTask: Task = {
      id: Date.now(),
      title: String(body.title),
      completed: false,
    };
    tasks.push(newTask);
    return NextResponse.json(newTask, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}

// PATCH -> partial update (expects { id, ...fields })
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, ...patch } = body;

    if (typeof id === "undefined") {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Only allow known fields to be updated
    const allowed = ["title", "completed"];
    const updates: Partial<Task> = {};
    // for (const key of Object.keys(patch)) {
    //   if (allowed.includes(key)) (updates as any)[key as keyof Task] = (patch as any)[key as keyof Task];
    // }
    for (const key of Object.keys(patch) as (keyof Task)[]) {
      if (allowed.includes(key)) {
        updates[key] = patch[key]!;
      }
    }

    tasks[idx] = { ...tasks[idx], ...updates };
    return NextResponse.json(tasks[idx]);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}

// DELETE
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    if (typeof id === "undefined")
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    const before = tasks.length;
    tasks = tasks.filter((t) => t.id !== id);
    if (tasks.length === before)
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
