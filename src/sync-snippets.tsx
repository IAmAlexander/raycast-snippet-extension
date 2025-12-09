import {
  showToast,
  Toast,
  getPreferenceValues,
  launchCommand,
  LaunchType,
} from "@raycast/api";

interface Preferences {
  githubRepo: string;
  branch: string;
}

interface Snippet {
  name: string;
  text: string;
  keyword?: string;
}

export default async function Command() {
  const preferences = getPreferenceValues<Preferences>();
  const { githubRepo, branch = "main" } = preferences;

  const rawUrl = `https://raw.githubusercontent.com/${githubRepo}/${branch}/snippets/snippets.json`;

  await showToast({
    style: Toast.Style.Animated,
    title: "Fetching snippets...",
  });

  try {
    // Fetch snippets from GitHub
    const response = await fetch(rawUrl);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch: ${response.status} ${response.statusText}`,
      );
    }

    const snippets = (await response.json()) as Snippet[];

    await showToast({
      style: Toast.Style.Animated,
      title: `Syncing ${snippets.length} snippets...`,
    });

    let successCount = 0;
    let errorCount = 0;

    // Create each snippet
    for (const snippet of snippets) {
      try {
        await launchCommand({
          ownerOrAuthorName: "raycast",
          extensionName: "snippets",
          name: "create-snippet",
          type: LaunchType.Background,
          context: {
            name: snippet.name,
            text: snippet.text,
            keyword: snippet.keyword || "",
          },
        });
        successCount++;

        // Small delay to prevent overwhelming Raycast
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        errorCount++;
        console.error(`Failed to create snippet "${snippet.name}":`, error);
      }
    }

    await showToast({
      style: Toast.Style.Success,
      title: "Sync complete!",
      message: `${successCount} snippets synced${errorCount > 0 ? `, ${errorCount} failed` : ""}`,
    });
  } catch (error) {
    console.error("Sync failed:", error);
    await showToast({
      style: Toast.Style.Failure,
      title: "Sync failed",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
