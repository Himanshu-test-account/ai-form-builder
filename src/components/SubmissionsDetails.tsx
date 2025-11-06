import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

type SubmissionContent = {
  [key: string]: string | number | boolean | string[] | null | undefined;
};

type Submission = {
  id: number;
  createdAt: Date;
  formId: number;
  content: SubmissionContent;
};

type Props = {
  submission: Submission;
  index: number;
};

const SubmissionsDetails: React.FC<Props> = ({ submission, index }) => {
  // Handle missing or invalid content
  if (!submission?.content || typeof submission.content !== "object") {
    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Response #{index + 1}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No content available for this submission.</p>
        </CardContent>
      </Card>
    );
  }

  const contentEntries = Object.entries(submission.content);

  if (contentEntries.length === 0) {
    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Response #{index + 1}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This submission has no responses.</p>
        </CardContent>
      </Card>
    );
  }

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) {
      return "N/A";
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(", ") : "No items";
    }
    if (typeof value === "object") {
      return JSON.stringify(value);
    }
    return String(value);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Response #{index + 1}</CardTitle>
          <span className="text-sm text-muted-foreground">
            {new Date(submission.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">Question</TableHead>
              <TableHead>Answer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contentEntries.map(([key, value], entryIndex) => (
              <TableRow key={`${submission.id}-${entryIndex}`}>
                <TableCell className="font-medium">{key}</TableCell>
                <TableCell className="break-words">{formatValue(value)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default SubmissionsDetails;