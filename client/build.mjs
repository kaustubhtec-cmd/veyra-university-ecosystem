import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.join(__dirname, 'dist');
const assetsDir = path.join(distDir, 'assets');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 1. Copy public/ assets (images)
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

// 2. Compile Tailwind CSS via pure-JS PostCSS + Tailwind v3
const cssInput = fs.readFileSync(path.join(__dirname, 'src/index.css'), 'utf8');
const cssResult = await postcss([
  tailwindcss(path.join(__dirname, 'tailwind.config.cjs')),
  autoprefixer()
]).process(cssInput, {
  from: path.join(__dirname, 'src/index.css'),
  to: path.join(assetsDir, 'index.css')
});
fs.writeFileSync(path.join(assetsDir, 'index.css'), cssResult.css, 'utf8');

// 3. Bundle TypeScript + React via pure-JS Webpack 5 + ts-loader
await new Promise((resolve, reject) => {
  webpack(
    {
      mode: 'production',
      entry: path.join(__dirname, 'src/main.tsx'),
      output: {
        path: assetsDir,
        filename: 'index.js',
        publicPath: '/assets/'
      },
      resolve: {
        extensions: ['.tsx', '.ts', '.jsx', '.js']
      },
      module: {
        rules: [
          {
            test: /\.tsx?$/,
            use: {
              loader: 'ts-loader',
              options: {
                configFile: path.join(__dirname, 'tsconfig.app.json'),
                transpileOnly: true,
                compilerOptions: {
                  noEmit: false,
                  allowImportingTsExtensions: false,
                  module: 'ESNext',
                  moduleResolution: 'bundler'
                }
              }
            },
            exclude: /node_modules/
          },
          {
            test: /\.css$/,
            type: 'asset/source'
          }
        ]
      },
      performance: { hints: false }
    },
    (err, stats) => {
      if (err) return reject(err);
      if (stats?.hasErrors()) {
        return reject(new Error(stats.toString({ colors: false, errors: true })));
      }
      resolve(stats);
    }
  );
});

// 4. Emit production index.html referencing compiled assets
const htmlSrc = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const prodHtml = htmlSrc
  .replace('</head>', '    <link rel="stylesheet" href="/assets/index.css" />\n  </head>')
  .replace('<script type="module" src="/src/main.tsx"></script>', '<script defer src="/assets/index.js"></script>');
fs.writeFileSync(path.join(distDir, 'index.html'), prodHtml, 'utf8');

console.log('✓ VEYRA client built cleanly to client/dist (pure JS Webpack 5 + Tailwind)');
