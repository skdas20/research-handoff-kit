# How do I prepare a reproducible handoff?

Record the input files, their source and usage terms, the software version, the command to run, and the output you expect. Send the manifest separately from the datasets when possible. Treat filenames as potentially sensitive.

This kit checks the bytes of small, explicitly selected files. Use signed manifests or established archival formats when you need authenticity or larger packaging workflows. Keep the original dataset and its acquisition notes alongside the analysis where permitted.

## When to use an archival format

The kit uses a flat manifest for up to 100 explicitly selected files totaling 50 MiB. For a directory of payload files and accompanying metadata, consider [BagIt (RFC 8493)](https://www.rfc-editor.org/rfc/rfc8493): a bag organizes payload and tag files and includes payload manifests. Use an archival tool when that structure is needed.

A checksum detects differences from a trusted reference. It does not establish who supplied the files or whether the analysis is valid. Record provenance (source, acquisition date, and usage terms) separately. If authenticity matters, use a signed manifest and verify the signature against a trusted key.
