import { ResumePage, resumeMetadata } from "@/components/pages/ResumePage";

export const metadata = resumeMetadata("en");

export default function Page() {
  return <ResumePage lang="en" />;
}
