export function parseDependencies(fileContent) {
  if (!fileContent.trim()) {
    throw new Error("Please paste a package-lock.json or package.json first.");
  }

  let data;
  try {
    data = JSON.parse(fileContent);
  } catch {
    throw new Error("Invalid JSON. Make sure you copied the entire file.");
  }

  const packages = [];
  const seen = new Set();

  // Type 1: package-lock.json
  if (data.packages) {
    for (const [path, info] of Object.entries(data.packages)) {
      if (!path || !info.version) continue;

      const name = path.split("node_modules/").pop();
      const key = `${name}@${info.version}`;

      if (!seen.has(key)) {
        seen.add(key);
        packages.push({ name, version: info.version });
      }
    }
    return packages;
  }

  // Type 2: package.json
  if (data.dependencies) {
    for (const [name, rawVersion] of Object.entries(data.dependencies)) {
      const version = rawVersion.replace(/^[\^~]/, "");
      packages.push({ name, version });
    }
  }

  if (data.devDependencies) {
    for (const [name, rawVersion] of Object.entries(data.devDependencies)) {
      const version = rawVersion.replace(/^[\^~]/, "");
      packages.push({ name, version });
    }
  }

  return packages;
}