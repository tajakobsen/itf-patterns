<script lang="ts">
	import { patterns } from '#lib/patterns.ts';

	interface Props {
		/** Positions of the two thumbs, as indexes in `patterns`. They may cross each other. */
		thumbs: [number, number];
	}

	let { thumbs = $bindable() }: Props = $props();

	const last = patterns.length - 1;
	let from = $derived(Math.min(...thumbs));
	let to = $derived(Math.max(...thumbs));
</script>

<fieldset>
	<legend>
		Vis {from === to ? patterns[from].gup : `${patterns[from].gup} til ${patterns[to].gup}`}
	</legend>

	<div class="slider" style:--from={from / last} style:--to={to / last}>
		{#each thumbs as thumb, i (i)}
			<input
				type="range"
				min="0"
				max={last}
				bind:value={thumbs[i]}
				aria-label={thumb < thumbs[1 - i] || (thumb === thumbs[1 - i] && i === 0) ? 'Fra' : 'Til'}
				aria-valuetext={patterns[thumb].gup}
			/>
		{/each}
	</div>

	<div class="labels" aria-hidden="true">
		{#each patterns as pattern, i (pattern.name)}
			<span class={{ selected: i >= from && i <= to }}>{parseInt(pattern.gup)}</span>
		{/each}
	</div>
</fieldset>

<style>
	fieldset {
		--thumb: 1.5rem;
		min-width: 0;
		max-width: 28rem;
		margin: 0 0 1.5rem;
		padding: 0;
		border: 0;
	}

	legend {
		margin-bottom: 0.5rem;
		padding: 0;
		font-weight: 700;
	}

	.slider {
		position: relative;
		height: var(--thumb);
	}

	.slider::before,
	.slider::after {
		content: '';
		position: absolute;
		top: calc(50% - 0.2rem);
		height: 0.4rem;
		border-radius: 0.2rem;
	}

	.slider::before {
		inset-inline: calc(var(--thumb) / 2);
		background: #b4bac2;
	}

	.slider::after {
		left: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--from));
		width: calc((100% - var(--thumb)) * (var(--to) - var(--from)));
		background: #1b1b1b;
	}

	/* The two inputs lie on top of each other, so only their thumbs take clicks. */
	input {
		position: absolute;
		inset: 0;
		z-index: 1;
		width: 100%;
		height: 100%;
		margin: 0;
		appearance: none;
		background: none;
		pointer-events: none;
	}

	input:focus-visible {
		outline: none;
	}

	input::-webkit-slider-thumb {
		appearance: none;
		box-sizing: border-box;
		width: var(--thumb);
		height: var(--thumb);
		border: 0.25rem solid #1b1b1b;
		border-radius: 50%;
		background: #fff;
		cursor: pointer;
		pointer-events: auto;
	}

	input::-moz-range-thumb {
		box-sizing: border-box;
		width: var(--thumb);
		height: var(--thumb);
		border: 0.25rem solid #1b1b1b;
		border-radius: 50%;
		background: #fff;
		cursor: pointer;
		pointer-events: auto;
	}

	input:focus-visible::-webkit-slider-thumb {
		outline: 3px solid #1c4fb0;
		outline-offset: 2px;
	}

	input:focus-visible::-moz-range-thumb {
		outline: 3px solid #1c4fb0;
		outline-offset: 2px;
	}

	.labels {
		display: flex;
		justify-content: space-between;
		margin-top: 0.25rem;
		color: #5a626c;
	}

	.labels span {
		width: var(--thumb);
		text-align: center;
	}

	.labels .selected {
		color: #1b1b1b;
		font-weight: 700;
	}
</style>
