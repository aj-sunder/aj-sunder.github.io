# aj-sunder.github.io

A static site with no build step.

    index.html       personal home page, complete in one file
    404.html         shown for any address that doesn't exist
    cutaway/         Cutaway, the interactive lessons, which has its own README

## Add a section

Create a folder such as `writing/` with an `index.html` in it, then copy the `<li>` line in the root `index.html` and point it at the new folder. It will be served at `/writing/`.

## Publish

    git add -A && git commit -m "Describe the change" && git push
