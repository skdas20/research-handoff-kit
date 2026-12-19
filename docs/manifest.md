# Manifest format

A version 1 manifest records the exact bytes of each selected file. For example, this describes a fictional CSV:

~~~json
{
  "version": 1,
  "algorithm": "SHA-256",
  "files": [
    {
      "name": "observations.csv",
      "bytes": 23,
      "sha256": "87a87bc7a02032d85f8f523e0b29283f3c83e936d59f024ea1138b66121b22c4"
    }
  ]
}
~~~

The required fields are `version: 1`, `algorithm: "SHA-256"`, and a nonempty `files` array of at most 100 entries. Each entry has a unique filename without path separators or control characters, a nonnegative integer `bytes` count, and a 64-character lowercase hexadecimal `sha256` digest. An optional `credit` field may be included. Select the original file and the manifest to verify them.
