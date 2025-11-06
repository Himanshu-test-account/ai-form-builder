"use client";

import React, { ChangeEvent, useActionState, useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { useFormStatus } from "react-dom";
import { Lock, Sparkles } from "lucide-react";
import { generateForm } from "@/actions/generateForm";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { MAX_FREE_FORM } from "@/lib/utils";

type InitialState = {
  message: string;
  success: boolean;
  data?: any;
};

const initialState: InitialState = {
  message: "",
  success: false,
};

type Props = {
  text?: string;
  totalForms?: number;
  isSubscribed?: boolean;
};

const GenerateFormInput: React.FC<Props> = ({ text = "", totalForms = 0, isSubscribed = false }) => {
  const [description, setDescription] = useState<string>(text);
  const [state, formAction] = useActionState(generateForm, initialState);
  const router = useRouter();

  // Update description if text prop changes
  useEffect(() => {
    setDescription(text);
  }, [text]);

  // Handle success/error toast and redirection
  useEffect(() => {
    if (!state.message) return;

    if (state.success) {
      toast.success(state.message);
      router.push(`/dashboard/forms/edit/${state.data.id}`);
    } else {
      toast.error(state.message);
    }
  }, [state, router]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDescription(e.target.value);
  };

  // Check if user can generate a new form
  const canGenerate = isSubscribed || totalForms < MAX_FREE_FORM;

  return (
    <form action={formAction} className="flex flex-col gap-2 my-8">
      <div className="flex items-center gap-4">
        <Label htmlFor="description" className="sr-only">
          Form Description
        </Label>

        <Input
          id="description"
          name="description"
          value={description}
          onChange={handleChange}
          type="text"
          placeholder="Write a prompt to generate form..."
          required
        />

        {canGenerate ? (
          <SubmitButton />
        ) : (
          <Button disabled className="h-12 flex items-center gap-2">
            <Lock />
            Upgrade Plan
          </Button>
        )}
      </div>
    </form>
  );
};

export default GenerateFormInput;

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending}
      className="h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center gap-2"
    >
      <Sparkles className="mr-1" />
      {pending ? "Generating form..." : "Generate Form"}
    </Button>
  );
};
