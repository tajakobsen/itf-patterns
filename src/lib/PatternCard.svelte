<script lang="ts">
	import { tick } from 'svelte';
	import type { Pattern } from '#lib/patterns.ts';

	interface Props {
		pattern: Pattern;
		/** Called when an answer has been checked. */
		oncheck?: () => void;
	}

	let { pattern, oncheck }: Props = $props();

	let answer = $state('');
	let flipped = $state(false);
	// Kept apart from `answer` so the border doesn't change while the card turns back.
	let correct = $state(false);

	const romanNumerals = ['I', 'II', 'III', 'IV', 'V'];
	const hintId = $props.id();

	let input: HTMLInputElement;
	let back: HTMLButtonElement;

	async function check(event: SubmitEvent) {
		event.preventDefault();
		if (!answer) {
			input.focus();
			return;
		}
		correct = Number(answer) === pattern.movements;
		flipped = true;
		await tick();
		back.focus({ preventScroll: true });
		oncheck?.();
	}

	/** Whether the answer was correct, or undefined if it hasn't been checked. */
	export function getResult() {
		return flipped ? correct : undefined;
	}

	export function reset() {
		answer = '';
		flipped = false;
	}

	async function retry() {
		reset();
		await tick();
		input.focus({ preventScroll: true });
	}
</script>

{#snippet beltMarking()}
	{#if pattern.tape}
		<span class="tape" style:background="var(--belt-{pattern.tape})"></span>
	{/if}
	{#if pattern.belt === 'black'}
		<span class="degree" aria-hidden="true">{romanNumerals[parseInt(pattern.grade) - 1]}</span>
	{/if}
{/snippet}

<div
	class="card"
	style:--belt="var(--belt-{pattern.belt})"
	style:--text={pattern.belt === 'white' || pattern.belt === 'yellow' ? '#1b1b1b' : '#fff'}
>
	<div class={["inner", { flipped }]}>
		<form
			class="face front"
			inert={flipped}
			onsubmit={check}
		>
			{@render beltMarking()}
			<!-- Covers the whole card, so a click anywhere outside the input checks the answer. -->
			<button class="cover" aria-label="Sjekk svaret for {pattern.name}"></button>
			<h2>{pattern.name}</h2>
			<input
				bind:this={input}
				bind:value={
					() => answer,
					(value) => (answer = value.replace(/\D/g, '').slice(0, 2))
				}
				type="text"
				inputmode="numeric"
				maxlength="2"
				autocomplete="off"
				aria-label="Antall bevegelser i {pattern.name}"
			/>
			<p>{pattern.grade}</p>
			{#if pattern.hint}
				<button
					type="button"
					class="hint-button"
					aria-label="Hint for {pattern.name}"
					aria-describedby={hintId}>?</button
				>
				<span class="hint" role="tooltip" id={hintId}>{pattern.hint}</span>
			{/if}
		</form>

		<button
			bind:this={back}
			type="button"
			class={["face back", { correct }]}
			inert={!flipped}
			onclick={retry}
		>
			{@render beltMarking()}
			<span class="sr-only">{correct ? 'Riktig.' : 'Feil.'}</span>
			<span class="name">{pattern.name}</span>
			<span class="movements">{pattern.movements}</span>
			<span class="sr-only">bevegelser</span>
			<span class="grade">{pattern.grade}</span>
			<span class="sr-only">Prøv igjen</span>
		</button>
	</div>
</div>

<style>
	.card {
		height: 13rem;
		perspective: 60rem;
	}

	.inner {
		position: relative;
		height: 100%;
		transform-style: preserve-3d;
		transition: transform 0.6s;
	}

	.inner.flipped {
		transform: rotateY(180deg);
	}

	.face {
		position: absolute;
		inset: 0;
		box-sizing: border-box;
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		background: var(--belt);
		color: var(--text);
		border-radius: 0.75rem;
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.2);
		backface-visibility: hidden;
	}

	.tape {
		position: absolute;
		inset-block: 0;
		right: 1.25rem;
		width: 0.9rem;
	}

	.degree {
		position: absolute;
		top: 1rem;
		right: 1.25rem;
		color: var(--belt-yellow);
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 2rem;
		font-weight: 700;
		line-height: 1;
		pointer-events: none;
	}

	.hint-button {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		width: 2rem;
		height: 2rem;
		padding: 0;
		border: 2px solid currentColor;
		border-radius: 50%;
		background: none;
		color: inherit;
		font: inherit;
		font-weight: 700;
		cursor: help;
	}

	.hint-button:focus-visible {
		outline: 3px solid var(--text);
		outline-offset: 2px;
	}

	.hint {
		position: absolute;
		bottom: calc(100% - 0.25rem);
		left: 0.6rem;
		z-index: 1;
		box-sizing: border-box;
		width: max-content;
		max-width: calc(100% - 1.2rem);
		padding: 0.5rem 0.75rem;
		border-radius: 0.5rem;
		background: #1b1b1b;
		color: #fff;
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.4);
		pointer-events: none;
		visibility: hidden;
	}

	.hint-button:hover + .hint,
	.hint-button:focus-visible + .hint {
		visibility: visible;
	}

	.cover {
		position: absolute;
		inset: 0;
		border: 0;
		border-radius: inherit;
		background: none;
		cursor: pointer;
	}

	.cover:focus-visible {
		outline: 3px solid var(--text);
		outline-offset: -8px;
	}

	h2,
	p {
		margin: 0;
		pointer-events: none;
		position: relative;
	}

	h2,
	.name {
		font-size: 1.5rem;
		font-weight: 700;
	}

	input {
		position: relative;
		box-sizing: border-box;
		width: 5rem;
		padding: 0.4rem;
		border: 2px solid #1b1b1b;
		border-radius: 0.5rem;
		background: #fff;
		color: #1b1b1b;
		font: inherit;
		font-size: 1.75rem;
		text-align: center;
	}

	input:focus-visible {
		outline: 3px solid var(--text);
		outline-offset: 2px;
	}

	.back {
		--result: #e0101f;
		overflow: hidden;
		transform: rotateY(180deg);
		padding: 0;
		border: 0;
		font: inherit;
		cursor: pointer;
	}

	.back.correct {
		--result: #1e9e4a;
	}

	/* The white line keeps the border visible on belts of the same color. */
	.back::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		box-shadow:
			inset 0 0 0 0.5rem var(--result),
			inset 0 0 0 0.75rem #fff;
	}

	.movements {
		font-size: 2.75rem;
		font-weight: 700;
		line-height: 1;
	}

	.back:focus-visible {
		outline: 3px solid #1b1b1b;
		outline-offset: 3px;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (prefers-reduced-motion: reduce) {
		.inner {
			transition: none;
		}
	}
</style>
