# Epsilon Lab
A browser exercise for students learning the epsilon definition of sequence convergence. Open index.html offline, pick a sequence, adjust ε and predict the first index after which all terms stay strictly inside the band.

Try 1/n at ε = 0.25. The fourth term touches the boundary, so the answer is 5. Switch to (−1)ⁿ/n and explain why the same answer works. Finally test (−1)ⁿ against zero.

The graph shows 24 terms. The proof covers the infinite tail. The checker compares integer hundredths to avoid rounding errors at the boundary.

## Contributing
Run `node test.cjs` from this directory with Node.js. For a new sequence, include its exact cutoff rule, proof and a boundary test. For a bug report include the sequence, tolerance, guess and expected feedback.
