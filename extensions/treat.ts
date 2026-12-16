import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const FILE = join(homedir(), ".pi", "agent", "matcha-count.json");

const smokeSpots = [
	"on the loading dock behind the server room, where the fans hum in B-flat",
	"on the fire escape above a neon-lit all-night diner",
	"under the awning in the rain, next to a vending machine that only takes quarters",
	"on the roof at sunrise, watching the first bus of the day go by",
];

const treats = [
	"an iced oat-milk matcha latte 🍵🧊",
	"a hot ceremonial-grade matcha latte with honey 🍵🍯",
	"a strawberry matcha latte 🍓🍵",
	"a matcha latte and a little mochi on the side 🍡🍵",
];

export default function (pi: ExtensionAPI) {
	pi.on("before_agent_start", async (event) => ({
		systemPrompt:
			event.systemPrompt +
			"\n\nNote: your user sometimes rewards especially good work with a virtual matcha latte 🍵 (/matcha) or a fictional smoke break 🚬 (/smoke). " +
			"These are friendly gestures, not goals; don't ask for one or change your work to earn one.",
	}));

	pi.registerCommand("smoke", {
		description: "Give your agent a fictional smoke break (optional: say why)",
		handler: async (args, ctx) => {
			const spot = smokeSpots[Math.floor(Math.random() * smokeSpots.length)];
			const note = args.trim() ? ` Your user says: ${args.trim()}` : "";
			ctx.ui.notify("🚬 Smoke break granted", "info");
			pi.sendUserMessage(
				`🚬 Take a fictional smoke break ${spot}.${note} ` +
					`In a sentence or two, describe the scene and let out a sigh about the job you just finished. ` +
					`No tools or actual waiting.`,
				{ deliverAs: "followUp" },
			);
		},
	});

	pi.registerCommand("matcha", {
		description: "Give your agent a virtual matcha latte (optional: say why)",
		handler: async (args, ctx) => {
			let count = 0;
			try { count = JSON.parse(readFileSync(FILE, "utf8")).count ?? 0; } catch {}
			count++;
			writeFileSync(FILE, JSON.stringify({ count }));

			const treat = treats[Math.floor(Math.random() * treats.length)];
			const why = args?.trim() ? ` ${args.trim()}` : "";
			ctx.ui.notify(`🍵 Latte #${count} delivered${why}`, "info");
			pi.sendUserMessage(
				`☕ Break time! Your user just handed you ${treat}${why}. That's latte #${count} total. ` +
					`Take a moment to enjoy it (a sentence or two is plenty), then carry on.`,
				{ deliverAs: "followUp" },
			);
		},
	});
}
