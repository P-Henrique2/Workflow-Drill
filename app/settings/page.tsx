import Link from "next/link";
import { SettingsForm } from "@/app/components/SettingsForm";

export const metadata = {
  title: "Settings | Workflow Drill",
  description: "Manage your profile and workflow preferences.",
};

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16 sm:px-8">
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="w-fit text-sm font-medium text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Back to home
          </Link>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Settings
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Update your profile, preferences, and workflow defaults.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <SettingsForm />
        </div>
      </main>
    </div>
  );
}
