# uploads

This directory stores media files uploaded by `uploadSV`.

## Structure

```text
uploads/
  avatars/   User avatar images
  posts/     Post images
  stories/   Story images
```

Some image files may exist directly inside `uploads/` because of old data or testing. The current source code prefers saving files into one of the valid folders: `avatars`, `posts`, or `stories`.

## How the server uses this directory

- Express serves this directory as static files at the `/uploads` route.
- Public URLs follow this format:

```text
http://localhost:<PORT>/uploads/<folder>/<filename>
```

Example:

```text
http://localhost:3000/uploads/posts/example.jpg
```

## Upload rules

- The upload API receives the file through the `image` field.
- The request body must include `folder`, and its value must be one of:
  - `avatars`
  - `posts`
  - `stories`
- Files are validated before they are stored.
- New filenames are generated with UUIDs, for example: `1115ed5b-8a69-4767-9895-4a8c794b1891.jpg`.
- Current upload size limit: `5MB`.

## Development notes

- This directory is runtime storage. Avoid renaming or deleting files manually if a database or another service may still reference their URLs.
- To delete an image, use the delete API:

```text
DELETE /api/images/:folder/:filename
```

- To get an image URL, use:

```text
GET /api/images/:folder/:filename
```

- If the repository does not need to keep real uploaded files, commit only `README.md` and/or `.gitkeep`. Media files generated while the app is running should be ignored with `.gitignore`.
