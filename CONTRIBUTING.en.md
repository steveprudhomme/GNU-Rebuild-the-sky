# Contribute

[Français](CONTRIBUTING.md)

Start by reproducing a bug, clarifying an installation step or adding a test with a synthetic FITS file. Look for `good first issue`. Discuss changes to the index format, projection or public interface in an issue first.

## Set up and test

Create a branch from main. Install Python 3.11 or later and Node.js 20 or later. From the project root, run these commands.

```sh
python -m pip install -r requirements-dev.txt
python scripts/check.py
```

The checks cover Python, JavaScript syntax, tests and version consistency. For visual changes, record the target, field of view and browser. Identify screen and headset tests separately. Update French and English together. Follow the [writing standards](docs/redaction/README.en.md).

## Submit a change

Keep each commit focused. Read the [Developer Certificate of Origin 1.1](https://developercertificate.org/) and sign your own commits with `git commit -s`. The Signed-off-by line confirms your right to submit the change. Describe results, tests and limitations in the pull request. A maintainer reviews the change and CI must pass before the merge.

## Release a version

VERSION is the source for `python atlas.py --version`. Update VERSION and both changelogs together. Run the checks and create an annotated `vX.Y.Z` tag on the tested commit. Push with `git push origin main` and `git push origin vX.Y.Z`.

The public interfaces include launchers, command-line options and the documented index structure. From 1.0.0 onward, use a major version for breaking changes, a minor version for compatible features and a patch version for compatible fixes. During 0.y.z, increase the minor version for a breaking change and document it explicitly.

[Semantic Versioning 2.0.0](https://semver.org/) · [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
