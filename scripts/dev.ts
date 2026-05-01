const processes = [
	Bun.spawn(["bun", "run", "dev:bridge"], {
		stdout: "inherit",
		stderr: "inherit"
	}),
	Bun.spawn(["bun", "run", "dev:game"], {
		stdout: "inherit",
		stderr: "inherit"
	})
];

const shutdown = () => {
	for (const process of processes) {
		process.kill();
	}
};

process.on("SIGINT", () => {
	shutdown();
	process.exit(0);
});

process.on("SIGTERM", () => {
	shutdown();
	process.exit(0);
});

await Promise.race(processes.map((process) => process.exited));
shutdown();
