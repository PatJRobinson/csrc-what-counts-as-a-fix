# What counts as a fix?

The Slidev deck and its speaker notes publish together. After deployment, open the [slides](https://patjrobinson.github.io/csrc-what-counts-as-a-fix/) on the presentation screen and the [speaker notes](https://patjrobinson.github.io/csrc-what-counts-as-a-fix/speaker/) on a phone or second screen.

The reader shows one slide’s timing, speaking cues, and memo excerpts at a time. Use **Previous** and **Next**, or the left and right arrow keys. The reader advances independently of the slides. You can bookmark a particular set of notes, such as `speaker/#7`.

## Publish

In the repository’s **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Push to `main` to publish both views. You can also run **Deploy slides and speaker notes** from the Actions tab.

If the **Read Pages settings** step fails with `HttpError: Not Found`, check the [repository’s Pages settings](https://github.com/PatJRobinson/csrc-what-counts-as-a-fix/settings/pages). Once **GitHub Actions** is selected as the source, rerun the failed workflow.

## Edit and preview

Edit the deck in `slides.md` and the reader text in `speaker-notes.md`. Keep one numbered heading per slide in the existing `## 1 · Title · Timing` format.

Run `pnpm install --frozen-lockfile` and `pnpm dev` to preview the deck. Open `/speaker/` on the same local server to preview the notes. `pnpm build` builds both into `dist/`.
