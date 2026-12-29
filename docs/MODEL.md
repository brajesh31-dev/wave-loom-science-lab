# Model and numerical contract

Let x=i/120 for integer i in 0…120. Define A=a sin(2π fa x + pa π/2), B=b sin(2π fb x + pb π/2), S=A+B. Amplitudes a,b belong to integers 0…6; cycle counts fa,fb to 1…6; phases pa,pb to 0…3. Wavelength in the normalized coordinate is 1/f. This avoids floating configuration ambiguity and ensures discrete orthogonality across 120 unique samples.

The graph includes x=1, which is the same periodic phase as x=0. Peak is max |S| for i=0…119. RMS is sqrt(sum of S² /120). Analytic RMS² = (a²+b²)/2 + a b cos((pa-pb)π/2) when cycle counts agree, otherwise (a²+b²)/2. The independent oracle uses quarter-turn trig identities to evaluate samples and exact cosine residues for the RMS. Floating residue near zero is displayed as zero to three decimals, without changing the underlying model.

SVG mapping X=20+i·680/120, Y=200−15·value. The fixed −12…12 range contains every allowed sum. All points are connected in order; the shape is a sampled trace, not an interpolated continuous extrema solver.

Controller state snapshots are copied. Draft and applied values are separated. Only a changed valid Apply records history, bounded to 32. Undo restores the previous applied state and matching draft; independent probe persists until Reset. Invalid settings throw and preserve state. No physical measurements or claims.