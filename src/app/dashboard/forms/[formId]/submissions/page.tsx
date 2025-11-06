import SubmissionsDetails from "@/components/SubmissionsDetails";
import prisma from "@/lib/prisma";
import React from "react";

const Submissions = async ({
  params,
}: {
  params: Promise<{ formId: string }>;
}) => {
  const formId = (await params).formId;

  const submissions = await prisma.submission.findMany({
    where: {
      formId: Number(formId),
    },
    include: {
      form: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (!submissions || submissions.length === 0) {
    return (
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold">No submissions found</h1>
        <p className="text-muted-foreground mt-2">
          No submissions have been collected for form ID {formId} yet.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Form Submissions</h1>
        <p className="text-muted-foreground mt-2">
          {submissions.length} submission{submissions.length !== 1 ? "s" : ""} found
        </p>
      </div>
      {submissions.map((submission: any, index: number) => {
        const submissionData = {
          id: submission.id,
          createdAt: submission.createdAt,
          formId: submission.formId,
          content: submission.content as Record<string, string | number | boolean | string[] | null | undefined>
        };
        return (
          <SubmissionsDetails 
            key={submission.id} 
            submission={submissionData} 
            index={index} 
          />
        );
      })}
    </div>
  );
};

export default Submissions;
