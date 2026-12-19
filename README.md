# Research Handoff Kit

![Two panels for recording and verifying research inputs](docs/preview.png)

Create a SHA-256 manifest of your analysis inputs and verify files before repeating someone else's work.

[Open the live tool](https://skdas20.github.io/research-handoff-kit/) · [Handoff guide](docs/handoff.md) · [Manifest format](docs/manifest.md)

## How do I check my first handoff?

Open the tool and click **Try the sample**, or choose up to 100 files with a combined size of 50 MiB. Download the manifest. A collaborator selects the files they received and loads the manifest to see what matches, changed, is missing, or is extra.

## Features

- Local browser hashing with no file uploads or accounts.
- JSON manifest with filenames, byte counts, and SHA-256 hashes.
- Clear comparison results and a fictional dataset to try.
- Static deployment with no runtime packages.

## How do I run my own copy?

Use this template, clone it, and run `npm run build` with Node.js 24. Serve `out/` on localhost for development or on HTTPS in production so browser hashing is available.

## FAQ

**What can a hash confirm?** Matching hashes provide evidence that the selected bytes match the manifest. They do not establish that the manifest came from a trusted sender or that a result reproduces.

**What is shared?** The downloaded file contains filenames, sizes, and hashes. Review those before sharing. Use a separate authorized channel to send the underlying data.

**How do I remove the credit?** Uncheck **Show template credit** before exporting. Please keep it if you can.

## Built with this template

- [Synthetic example](https://skdas20.github.io/research-handoff-kit/) demonstrates a verified handoff.

[MIT](LICENSE)
