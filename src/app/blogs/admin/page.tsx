import type { Metadata } from "next";
import { BlogAdminClient } from "@/site/blogs/BlogAdminClient";

export const metadata: Metadata = {
  title: "Blog Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogAdminPage() {
  return <BlogAdminClient />;
}
