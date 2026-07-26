# Portfolio Website (Hugo)

Personal portfolio site built with Hugo (no theme, custom layouts).

## Requirements

Install [Hugo](https://gohugo.io/installation/) first.

**macOS (Homebrew):**

```bash
brew install hugo
```

**Windows (Chocolatey):**

```bash
choco install hugo-extended
```

**Check install:**

```bash
hugo version
```

## How to run (from a zip)

1. Unzip the project folder.
2. Open a terminal inside the project folder (the folder that contains `hugo.toml`).
3. Start the local server:

```bash
hugo server
```

4. Open this link in your browser:

```text
http://localhost:1313/
```

5. Stop the server with `Ctrl + C`.

### Optional commands

Build a production version into the `public/` folder:

```bash
hugo
```

Build and minify:

```bash
hugo --minify
```

## Project structure

```text
assets/          CSS and JS source files
layouts/         Hugo HTML templates and partials
static/images/   Images (profile photo, favicon)
hugo.toml        Site settings
.gitignore       Files ignored by Git
```

## About `.gitignore`

These folders/files are ignored because Hugo creates them automatically when you run the site:

| Item | Why ignored |
|------|-------------|
| `public/` | Build output from `hugo` / `hugo server` |
| `resources/` | Hugo cache / generated assets |
| `.hugo_build.lock` | Temporary lock file while Hugo runs |
| `.DS_Store` | macOS system file |

You do **not** need to share `public/` or `resources/` in the zip. Anyone who runs `hugo server` will get them generated on their machine.

## Notes

- Edit your details in `hugo.toml` and the files inside `layouts/partials/`.
- Put images in `static/images/`.
- After changing files, Hugo usually refreshes the browser automatically.
