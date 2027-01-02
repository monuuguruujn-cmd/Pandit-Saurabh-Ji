import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import { extname, relative, resolve, sep } from 'node:path';

const publicDirectory = resolve(process.cwd(), 'public');
const mediaExtensions = {
  images: new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg', '.bmp']),
  videos: new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogv', '.ogg']),
};
const excludedGalleryImages = new Set(['zodiac-wheel.png', 'shiva-ji.webp', 'kundali.webp']);
const mediaDirectories = [
  { directory: resolve(publicDirectory, 'images'), urlPrefix: '/images', type: 'images' },
  { directory: resolve(publicDirectory, 'gallery'), urlPrefix: '/gallery', type: 'images' },
  { directory: resolve(publicDirectory, 'video'), urlPrefix: '/video', type: 'videos' },
  { directory: resolve(publicDirectory, 'videos'), urlPrefix: '/videos', type: 'videos' },
];
const virtualMediaId = 'virtual:site-media';
const resolvedMediaId = `\0${virtualMediaId}`;

function scanMedia(directory, urlPrefix, extensions) {
  if (!existsSync(directory)) return [];

  const media = [];
  const visit = (currentDirectory) => {
    const entries = readdirSync(currentDirectory, { withFileTypes: true })
      .sort((left, right) => left.name.localeCompare(right.name, undefined, { numeric: true }));

    for (const entry of entries) {
      const fullPath = resolve(currentDirectory, entry.name);
      if (entry.isDirectory()) {
        visit(fullPath);
      } else if (entry.isFile() && extensions.has(extname(entry.name).toLowerCase())) {
        const file = relative(directory, fullPath).split(sep).join('/');
        const encodedFile = file.split('/').map(encodeURIComponent).join('/');
        media.push({ file, src: `${urlPrefix}/${encodedFile}` });
      }
    }
  };

  visit(directory);
  return media;
}

function publicMediaManifest() {
  return {
    name: 'public-media-manifest',
    resolveId(id) {
      return id === virtualMediaId ? resolvedMediaId : null;
    },
    load(id) {
      if (id !== resolvedMediaId) return null;

      const images = mediaDirectories
        .filter(({ type }) => type === 'images')
        .flatMap(({ directory, urlPrefix }) =>
          scanMedia(directory, urlPrefix, mediaExtensions.images),
        )
        .filter(({ file }) => !excludedGalleryImages.has(file.split('/').pop()));
      const videos = mediaDirectories
        .filter(({ type }) => type === 'videos')
        .flatMap(({ directory, urlPrefix }) =>
          scanMedia(directory, urlPrefix, mediaExtensions.videos),
        );

      return `export const galleryImages = ${JSON.stringify(images)};\nexport const galleryVideos = ${JSON.stringify(videos)};`;
    },
    configureServer(server) {
      const watchedDirectories = mediaDirectories
        .map(({ directory }) => directory)
        .filter(existsSync);
      server.watcher.add(watchedDirectories);
      server.watcher.on('all', (event, changedPath) => {
        if (!['add', 'unlink', 'addDir', 'unlinkDir'].includes(event)) return;
        if (watchedDirectories.some((directory) => changedPath.startsWith(`${directory}${sep}`))) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), publicMediaManifest()],
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
