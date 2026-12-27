# Cutaway

Open it up and see how it works.

A static site with no build step. Open `index.html` to preview it on your computer.

    index.html       home page
    lessons.html     every lesson, with search and filters
    topics.js        the catalog: subjects, lessons, volumes and paths
    assets/          shared styles and scripts
    tools/site.py    adds a page and checks the catalog
    tools/covers.py  draws the volume covers
    <folder>/        one folder per guide, each with its own index.html

The home page, search, filters, counts and paths are all drawn from `topics.js`.

## Add a single lesson

1. Put the finished page in the site. This makes the folder and adds the brand bar, styles and reading tracker:

       python3 tools/site.py add ~/Downloads/lesson.html vector-search

2. Add a line to `GUIDES` in `topics.js`:

       { folder: 'vector-search', title: 'How vector search stays fast', about: 'One sentence on what the reader finds out.', subjects: ['ai', 'databases'], level: 2, minutes: 10, find: 'hnsw ann index' },

3. Check that everything lines up:

       python3 tools/site.py check

## Add a volume with chapters

Do the same, and give the entry a `lessons` list. Each chapter's `at` is the `id` of its section in the page. Copy the "How the web works" entry as a starting point. `art` names a drawing in `assets/covers/`. A volume without one gets a closed block. `tools/covers.py` draws them, so a new volume can have its own.

## Add a subject or a path

Subjects are in `SUBJECTS` and role paths are in `PATHS`, both in `topics.js`. A misspelled subject or a path to a missing lesson shows a warning in the browser console.

## The brand

The mark is a solid block with one corner cut away. Every cover is the same block with a different interior in one color. Black is the background. Sky blue is for Build, green for Design, pink for Run, violet for Data and AI, and amber is an accent. Headings are heavy Hanken Grotesk. The voice is curious and plain.

## Publish

    git add -A && git commit -m "Add vector search lesson" && git push
