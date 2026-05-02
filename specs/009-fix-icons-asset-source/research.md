# Research: Loading Local Assets in Vite

**Date**: 2026-05-02
**Feature**: Fix Icon Asset Source

## 1. Research Task

How to dynamically get a list of all icon files from the `apps/web/data/assets/icons` directory within a Vite-based React application.

## 2. Findings

### Decision
Use Vite's built-in `import.meta.glob` feature.

### Rationale
- **Native Integration**: `import.meta.glob` is a feature provided directly by Vite, ensuring seamless integration with the build process without requiring external scripts or additional dependencies.
- **Static Analysis**: Vite statically analyzes the glob pattern, which allows it to include the matched files in the build output and provide URLs for them.
- **Simplicity**: It provides a simple, one-line solution to get an object mapping file paths to their dynamically importable modules or static URLs. For icons, we can use the eager loading option to get the URLs directly.

The implementation will look something like this in `assetService.ts`:

```typescript
const iconModules = import.meta.glob('/data/assets/icons/**/*.svg', { eager: true, as: 'url' });

// The 'iconModules' object will be structured like:
// {
//   '/data/assets/icons/group1/icon1.svg': '/assets/icon1.12345.svg',
//   '/data/assets/icons/group2/icon2.svg': '/assets/icon2.67890.svg'
// }

// This can then be processed to match the existing IconRegistry interface.
```

### Alternatives Considered

1.  **Custom Build Script**:
    - **Description**: A Node.js script could be written to run before the `vite build` command. This script would use `fs.readdir` to scan the directory and generate a `icons.json` manifest file. The application would then import this JSON file.
    - **Rejected Because**: This adds complexity and an extra step to the build process. It's less efficient than Vite's integrated solution and can lead to the manifest becoming stale if the script isn't run.

2.  **Serving the Directory**:
    - **Description**: Configure the development server to allow directory listing for `/data/assets/icons/` and then fetch and parse the HTML directory listing.
    - **Rejected Because**: This is a security risk, is not a production-viable solution, and is overly complex compared to `import.meta.glob`. It would also require different logic for development and production builds.
