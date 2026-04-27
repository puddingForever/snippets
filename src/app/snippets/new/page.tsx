"use client";
import { createSnippet } from "@/actions";
import { useActionState, startTransition } from "react";

export default function SnippetCreatePage() {
  const [formState, action] = useActionState(createSnippet, {
    message: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      action(formData);
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="font-bold m-3">Create Snippet</h3>
      <div className="flex flex-col gap-4">
        <div className="flex gap-4">
          <label className="w-12" htmlFor="title">
            {" "}
            title{" "}
          </label>
          <input
            name="title"
            className="border rounded p-2 w-full"
            id="title"
          />
        </div>
        <div className="flex gap-4">
          <label className="w-12" htmlFor="code">
            {" "}
            code{" "}
          </label>
          <textarea
            name="code"
            className="border rounded p-2 w-full"
            id="code"
          />
        </div>
        <div>{formState.message}</div>
        <button className="rounded p-2 bg-blue-900" type="submit">
          {" "}
          Create{" "}
        </button>
      </div>
    </form>
  );
}
