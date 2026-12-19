# How do I prepare a reproducible handoff?

Record the input files, their source and usage terms, the software version, the command to run, and the output you expect. Send the manifest separately from the datasets when possible. Treat filenames as potentially sensitive.

This kit checks the bytes of small, explicitly selected files. Use signed manifests or established archival formats when you need authenticity or larger packaging workflows. Keep the original dataset and its acquisition notes alongside the analysis where permitted.

## Classroom exercise: compare two revisions

Use fictional files in a temporary folder. Create `observations.csv` with `sample,score\nA,10\n` and `labels.csv` with `sample,label\nA,ok\n` (each `\n` represents a newline). Download a manifest for both files. Ask students: if the score changes from 10 to 11, will the byte count change? Which file will verify? Predict the result before checking.

Change only the score to 11. Select both files and the original manifest, then choose **Verify selected files**. The expected result is Changed for observations.csv and Verified for labels.csv. Both score revisions have the same byte count; the digest detects the edit.
