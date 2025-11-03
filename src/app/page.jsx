import { redirect } from "next/navigation";

export default function Page() {
  // Redirect root to /home where the Home page now lives
  redirect("/home");
}
