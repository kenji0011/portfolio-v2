import React from "react";
import type { Metadata } from "next";
import { ContactFlowView } from "@/components/pages/ContactFlowView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Kean Gabriel Salvahan about software engineering, data analytics, or QA and automation projects.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactFlowView />;
}
