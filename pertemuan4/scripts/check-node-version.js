const [major, minor] = process.versions.node.split('.').map(Number);
const supported = (major === 22 && minor >= 12) || major === 24;

if (!supported) {
  console.error(
    `Unsupported Node.js ${process.versions.node}. Use Node.js 22.12+ or 24 LTS.`,
  );
  process.exit(1);
}
