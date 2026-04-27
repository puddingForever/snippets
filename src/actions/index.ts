"use server";
import { db } from "@/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function editSnippet(id: number, code: string) {
  await db.snippet.update({
    where: { id },
    data: { code },
  });

  revalidatePath(`/snippets/${id}`);
  redirect(`/snippets/${id}`);
}

export async function deleteSnippet(id: number) {
  await db.snippet.delete({
    where: { id },
  });

  revalidatePath("/");
  redirect("/");
}

export async function createSnippet(
  formState: { message: string },
  formData: FormData,
) {
  try {
    const title = String(formData.get("title") ?? "").trim();
    const code = String(formData.get("code") ?? "").trim();

    if (title.length < 3) {
      return { message: "타이틀 제대로 입력해라..." };
    }

    if (code.length < 10) {
      return { message: "코드 제대로 입력해라..." };
    }

    const snippet = await db.snippet.create({
      data: {
        title,
        code,
      },
    });
    console.log(snippet);
  } catch (err: unknown) {
    if (err instanceof Error) {
      return { message: err.message };
    } else {
      return { message: "error occured" };
    }
  }

  revalidatePath("/");
  redirect("/");
}
