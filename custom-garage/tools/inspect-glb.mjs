import { open } from 'node:fs/promises';

async function readScene(path) {
  const file = await open(path);
  try {
    const {size} = await file.stat();
    async function read(length, position) {
      const buf = Buffer.alloc(length);
      let offset = 0;
      while (offset < length) {
        const {bytesRead} = await file.read(buf, offset, length - offset, position + offset);
        if (!bytesRead) throw Error('Neúplný soubor GLB.');
        offset += bytesRead;
      }
      return buf;
    }
    const header = await read(20, 0);
    if (header.toString('ascii', 0, 4) !== 'glTF' || header.readUInt32LE(4) !== 2 ||
        header.readUInt32LE(8) !== size || header.toString('ascii', 16, 20) !== 'JSON') {
      throw Error('Očekávám GLB 2.0 s platnou hlavičkou.');
    }
    const length = header.readUInt32LE(12);
    if (length > size - 20 || length > 64 * 1024 * 1024) throw Error('Neplatná nebo příliš velká část JSON.');
    return JSON.parse((await read(length, 20)).toString());
  } finally {
    await file.close();
  }
}

function inspect({nodes = [], meshes = [], accessors = [], materials = []}) {
  const rows = nodes.map((node, id) => {
    const mesh = node.mesh == null ? null : meshes[node.mesh];
    if (node.mesh != null && !mesh) throw Error('Chybí geometrie uzlu ' + id);
    const parts = mesh?.primitives ?? [];
    const triangles = parts.reduce((sum, p) => {
      const count = accessors[p.indices ?? p.attributes.POSITION].count;
      const mode = p.mode ?? 4;
      if (mode === 4) return sum + Math.floor(count / 3);
      if (mode === 5 || mode === 6) return sum + Math.max(0, count - 2);
      return sum;
    }, 0);
    return {
      id, node: node.name ?? '', children: node.children?.join(',') ?? '',
      mesh: mesh ? '#' + node.mesh + ' ' + (mesh.name ?? '') : '',
      triangles,
      materials: [...new Set(parts.map(p => p.material == null ? 'default' :
        '#' + p.material + ' ' + (materials[p.material]?.name ?? '')))].join(', ')
    };
  });
  console.table(rows);
  console.log('Trojúhelníky ve všech uzlech:', rows.reduce((n, r) => n + r.triangles, 0));
}

try {
  if (!process.argv[2]) throw Error('Použití: node tools/inspect-glb.mjs model.glb');
  inspect(await readScene(process.argv[2]));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
