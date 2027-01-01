<script lang="ts">
	import GradeRange from '#lib/GradeRange.svelte';
	import PatternCard from '#lib/PatternCard.svelte';
	import ResultDialog from '#lib/ResultDialog.svelte';
	import { grades, patterns, type Pattern } from '#lib/patterns.ts';

	const title = 'Bevegelser i ITF-mønstre';
	const description =
		'Husker du antall bevegelser i mønstrene i ITF Taekwon-Do? Test deg selv fra 9. gup til 5. dan.';
	// Social media needs full addresses, so these must change if the app moves.
	const url = 'https://tajakobsen.github.io/itf-patterns/';
	const image = `${url}social.png`;

	let cards: PatternCard[] = $state([]);
	// Shows the color belts by default.
	let thumbs: [number, number] = $state([0, grades.indexOf('1. gup')]);

	let from = $derived(Math.min(...thumbs));
	let to = $derived(Math.max(...thumbs));

	function isShown(pattern: Pattern) {
		const index = grades.indexOf(pattern.grade);
		return index >= from && index <= to;
	}

	let resultDialog: ResultDialog;
	let resultTimer: ReturnType<typeof setTimeout> | undefined;

	function scheduleResult() {
		clearTimeout(resultTimer);
		// Lets the last card finish turning before the dialog covers it.
		resultTimer = setTimeout(showResultIfDone, 900);
	}

	function showResultIfDone() {
		const results = cards.filter((_, i) => isShown(patterns[i])).map((card) => card.getResult());
		if (results.includes(undefined)) return;
		resultDialog.show(results.filter(Boolean).length, results.length);
	}

	function resetAll() {
		for (const card of cards) card.reset();
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:locale" content="nb_NO" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Hvor mange bevegelser? Belter i hvitt, gult, grønt, blått, rødt og svart."
	/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main>
	<h1>Hvor mange bevegelser?</h1>
	<p>Skriv inn antall bevegelser i hvert mønster, og klikk på kortet for å sjekke svaret.</p>

	<GradeRange bind:thumbs />

	<div class="grid">
		{#each patterns as pattern, i (pattern.name)}
			<!-- Hidden rather than removed, so answers are kept when the range changes. -->
			<div
				class={{ 'new-belt': pattern.belt !== patterns[i - 1]?.belt }}
				hidden={!isShown(pattern)}
			>
				<PatternCard {pattern} oncheck={scheduleResult} bind:this={cards[i]} />
			</div>
		{/each}
	</div>

	<button type="button" onclick={resetAll}>Nullstill</button>
</main>

<ResultDialog bind:this={resultDialog} onreset={resetAll} />

<style>
	:global(:root) {
		--belt-white: #fff;
		--belt-yellow: #ffd21f;
		--belt-green: #17803d;
		--belt-blue: #1c4fb0;
		--belt-red: #c81e2b;
		--belt-black: #111;
	}

	:global(body) {
		margin: 0;
		background: #e4e7eb;
		color: #1b1b1b;
		font-family: system-ui, sans-serif;
	}

	main {
		max-width: 56rem;
		margin: 0 auto;
		padding: 2rem 1rem;
	}

	h1 {
		margin: 0 0 0.5rem;
	}

	p {
		margin: 0 0 1.5rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.25rem;
	}

	button {
		display: block;
		margin: 2rem auto 0;
		padding: 0.75rem 2rem;
		border: 0;
		border-radius: 0.5rem;
		background: #1b1b1b;
		color: #fff;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	button:hover {
		background: #3a3a3a;
	}

	button:focus-visible {
		outline: 3px solid #1b1b1b;
		outline-offset: 3px;
	}

	@media (max-width: 44rem) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
		}

		/* Starts each belt color on a new row, so cards of the same color sit side by side. */
		.new-belt {
			grid-column-start: 1;
		}
	}

	@media (max-width: 26rem) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
