<script lang="ts">
	let { onreset }: { onreset: () => void } = $props();

	let dialog: HTMLDialogElement;
	let correct = $state(0);
	let total = $state(0);
	let comment = $derived(getComment(correct, total));

	function getComment(correct: number, total: number) {
		if (correct === total) return 'Perfekt! Alle svarene var riktige.';
		if (correct === 0) return 'Ikke gi opp! Alle må begynne et sted, og nå har du sett fasiten.';

		const share = correct / total;
		if (share >= 0.7) return 'Veldig bra! Nå er du nesten i mål.';
		if (share >= 0.4) return 'Godt jobbet! Litt mer øving, så sitter det.';
		return 'God start! Du blir bedre for hver runde, så prøv igjen.';
	}

	export function show(newCorrect: number, newTotal: number) {
		correct = newCorrect;
		total = newTotal;
		dialog.showModal();
	}

	function reset() {
		dialog.close();
		onreset();
	}
</script>

<dialog bind:this={dialog} aria-labelledby="result-heading">
	<button type="button" class="close" aria-label="Lukk" onclick={() => dialog.close()}>
		<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19" /></svg>
	</button>
	<h2 id="result-heading">Riktige svar</h2>
	<p class="score">{correct} av {total}</p>
	<p class="comment">{comment}</p>
	<button type="button" class="reset" onclick={reset}>Nullstill</button>
</dialog>

<style>
	dialog {
		box-sizing: border-box;
		width: min(22rem, calc(100% - 2rem));
		padding: 2.5rem 1.5rem 2rem;
		border: 0;
		border-radius: 0.75rem;
		background: #fff;
		color: #1b1b1b;
		box-shadow: 0 8px 32px rgb(0 0 0 / 0.4);
		text-align: center;
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 0.5);
	}

	h2 {
		margin: 0;
		font-size: 1.5rem;
	}

	.score {
		margin: 0.5rem 0;
		font-size: 3rem;
		font-weight: 700;
		line-height: 1.2;
	}

	.comment {
		margin: 0 0 1.5rem;
		text-wrap: balance;
	}

	button {
		border: 0;
		border-radius: 0.5rem;
		font: inherit;
		cursor: pointer;
	}

	button:focus-visible {
		outline: 3px solid #1b1b1b;
		outline-offset: 3px;
	}

	.close {
		position: absolute;
		top: 0.5rem;
		right: 0.5rem;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0.6rem;
		background: none;
		color: inherit;
	}

	.close:focus-visible {
		outline-offset: -3px;
	}

	.close:hover {
		background: #e4e7eb;
	}

	.close svg {
		display: block;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
	}

	.reset {
		padding: 0.75rem 2rem;
		background: #1b1b1b;
		color: #fff;
		font-weight: 700;
	}

	.reset:hover {
		background: #3a3a3a;
	}
</style>
