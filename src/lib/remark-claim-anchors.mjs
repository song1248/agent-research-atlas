// Markdown parses [¶](#claim-id) as an ordinary inline link.
// Published pages give claim paragraphs and inline source links stable IDs.
// Headings can retain their published IDs when their wording changes.
export default function claimAnchors() {
  return (tree, file) => {
    const seen = new Set();
    const sourceMentions = new Map();

    function walk(node) {
      if (node.type === 'link' && /^#source-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(node.url)) {
        const key = node.url.slice('#source-'.length);
        const count = (sourceMentions.get(key) ?? 0) + 1;
        sourceMentions.set(key, count);
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, id: `cite-${count}-${key}`, 'data-source-key': key };
      }
      if (!node.children) return;
      if (node.type === 'heading') {
        const last = node.children.at(-1);
        const marker = last?.type === 'text' && / \{#([\p{L}\p{N}_-]+)\}$/u.exec(last.value);
        if (marker) {
          last.value = last.value.slice(0, marker.index);
          node.data ??= {};
          node.data.hProperties = { ...node.data.hProperties, id: marker[1] };
        }
      }
      if (node.type === 'paragraph') {
        const markers = node.children.filter((child) =>
          child.type === 'link' &&
          child.children.length === 1 &&
          child.children[0].type === 'text' &&
          child.children[0].value === '¶',
        );
        if (markers.length) {
          const marker = markers[0];
          if (markers.length !== 1 || marker !== node.children.at(-1) ||
              !/^#claim-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(marker.url)) {
            file.fail('Place one [¶](#claim-stable-id) marker at the end of the claim paragraph.', node);
          }
          const id = marker.url.slice(1);
          if (seen.has(id)) file.fail(`Duplicate claim ID: ${id}`, marker);
          seen.add(id);
          node.children.pop();
          node.data ??= {};
          node.data.hProperties = { ...node.data.hProperties, id, 'data-claim': '' };
        }
      }
      node.children.forEach(walk);
    }

    walk(tree);
  };
}
