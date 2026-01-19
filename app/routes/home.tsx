import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "hollow knight" },
		{ name: "description", content: "hollow knight" },
	];
}

export default function Home({}: Route.ComponentProps) {
	return <div>hollow knight</div>;
}
