import { Plugin, Editor } from 'obsidian';

const PR_URL_REGEX =
	/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)\/?$/;

export default class GithubPrLinkFormatter extends Plugin {
	async onload() {
		this.registerEvent(
			this.app.workspace.on(
				'editor-paste',
				(evt: ClipboardEvent, editor: Editor) => {
					const text = evt.clipboardData
						?.getData('text/plain')
						?.trim();
					if (!text) return;

					const match = text.match(PR_URL_REGEX);
					if (!match) return;

					const [, , repo, prNumber] = match;
					const markdown = `[PR #${prNumber} \`${repo}\`](${text})`;

					evt.preventDefault();
					editor.replaceSelection(markdown);
				},
			),
		);
	}
}
