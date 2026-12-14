Visit **[thomasmbury.github.io/bury-lab-website](https://thomasmbury.github.io/bury-lab-website)** 🚀

# Bury Lab website

Built with [Lab Website Template](https://greene-lab.gitbook.io/lab-website-template-docs).

## Common updates

| To... | Edit |
|---|---|
| Add a paper | Nothing, if it is on ORCID: the site checks weekly and opens a pull request to approve. Otherwise add its DOI to `_data/sources.yaml` |
| Hide a duplicate preprint | `_data/sources.yaml`, with `remove: true` |
| Add a lab member | Copy a file in `_members/`, and put the photo in `images/` |
| Move someone to alumni | Add `group: alum` to their file, and list them in `team/index.md` |
| Add software | `_data/projects.yaml` |
| Update highlights | `index.md` |
| Replace the CV | `uploads/thomas_bury_cv.pdf` (keep the same name) |

All of these can be done in the browser on GitHub. The site rebuilds by itself after each change.
