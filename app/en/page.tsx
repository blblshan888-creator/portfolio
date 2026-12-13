import type { Metadata } from "next";
import HomePage from "../components/home-page";

export const metadata: Metadata = {
  title: "David Cao | AI content and creator growth",
  description: "AI projects, creator operations and content work by David Cao, formerly at ByteDance and Bilibili.",
};

export default function Page() {
  return <HomePage locale="en" />;
}
