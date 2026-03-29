import { Hook, Category } from "@/lib/types/hook";

interface HookCardProps {
  hook: Hook;
}

const categoryColors: Record<Category, string> = {
  Notification: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
  Tool: "bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400",
  Workflow: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
  Integration: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
  Other: "bg-gray-500/10 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400",
};

const categoryLabels: Record<Category, string> = {
  Notification: "通知",
  Tool: "工具",
  Workflow: "工作流",
  Integration: "集成",
  Other: "其他",
};

export function HookCard({ hook }: HookCardProps) {
  return (
    <a
      href={hook.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mb-4 flex items-start justify-between">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            categoryColors[hook.category]
          }`}
        >
          {categoryLabels[hook.category]}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {hook.name}
      </h3>

      <p className="mb-4 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
        <span className="text-xs text-zinc-500 dark:text-zinc-500">
          by {hook.author}
        </span>
        <div className="flex gap-1">
          {hook.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
