# Epsilon Lab
A browser exercise for students learning the epsilon definition of sequence convergence. Open index.html offline, pick a sequence, adjust ε and predict the first index after which all terms stay strictly inside the band.

Try 1/n at ε = 0.25. The fourth term touches the boundary, so the answer is 5. Switch to (−1)ⁿ/n and explain why the same answer works. Finally test (−1)ⁿ against zero.

The graph shows 24 terms at a time. The proof covers the infinite tail. The checker compares integer hundredths to avoid rounding errors at the boundary.

## Contributing
Run `node test.cjs` from this directory with Node.js. For a new sequence, include its exact cutoff rule, proof and a boundary test. For a bug report include the sequence, tolerance, guess and expected feedback.

## A five-minute experiment for two students

1. Pick **One spike** and **Repeating spikes** in turn. Both begin at ε = 0.25. Based on terms 1–24 alone, predict whether N = 5 works.
2. Check terms 25–48. Revise your prediction and test N = 31 on each sequence.
3. Switch to terms 49–72. Explain why a later spike matters even if the proposed cutoff itself is inside the band.
4. Challenge your partner to give a counterexample for N = 10,001 without plotting any more points.

<details><summary>Instructor notes</summary>

For a single spike, 30 fails and all terms from 31 onward pass. For recurring spikes, take the first multiple of 30 at or above the proposed index. For 10,001 this is 10,020. Neither a finite plot nor a finite test establishes convergence. The proof needs an argument for every later index.

</details>

## Testing and feedback

The test suite checks six sequences at 96 tolerances, samples the first 100 terms, and simulates the guided exercise controls. It does not check browser layout. To report a confusing explanation, open a GitHub issue with the sequence, ε, your proposed N and the step where the explanation stopped making sense.
