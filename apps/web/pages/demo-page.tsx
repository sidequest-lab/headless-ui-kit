"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Input,
  ToastProvider,
  ToastViewport,
  useToast,
} from "@repo/ui";

function DemoContent() {
  const { addToast } = useToast();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSave() {
    if (!name) {
      addToast({
        title: "Validation error",
        description: "Name is required",
      });
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      addToast({
        title: "Saved",
        description: `Profile updated for ${name}`,
      });
      setName("");
    }, 900);
  }

  return (
    <main className="min-h-screen bg-neutral-950 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg">
        <Card.Root className="rounded-2xl border border-neutral-800 bg-neutral-900 px-10 py-9 shadow-xl">
          {/* Header */}
          <Card.Header className="mb-8">
            <h1 className="text-2xl font-semibold text-neutral-100">
              Headless UI Demo
            </h1>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              Demonstration of reusable, headless components
            </p>
          </Card.Header>

          {/* Body */}
          <Card.Body className="space-y-6">
            <div className="space-y-2">
              <Input
                label="Name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                helperText="This will be shown publicly"
                className="
                  w-full rounded-md bg-neutral-950 border border-neutral-700
                  px-3 py-2.5 text-sm text-neutral-100
                  focus:outline-none focus:ring-2 focus:ring-indigo-500
                "
              />
            </div>
          </Card.Body>

          {/* Footer */}
          <Card.Footer className="mt-10 flex justify-center">
            <Button
              onClick={handleSave}
              loading={loading}
              className="
                inline-flex items-center justify-center
                rounded-md bg-indigo-600 px-6 py-2.5
                text-sm font-medium text-white
                hover:bg-indigo-500 transition
                disabled:opacity-50
                data-loading:opacity-70
                "
            >
              Save profile
            </Button>
          </Card.Footer>
        </Card.Root>

        {/* Toasts */}
        <div className="mt-6 flex justify-center">
          <ToastViewport />
        </div>
      </div>
    </main>
  );
}

export default function DemoPage() {
  return (
    <ToastProvider>
      <DemoContent />
    </ToastProvider>
  );
}
