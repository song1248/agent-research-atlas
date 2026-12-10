// Markdown and MDX both parse [¶](#claim-id) as an ordinary inline link.
// Published pages use that marker to give the enclosing statement a stable ID.
export default function claimAnchors() {
  return (tree, file) => {
    const seen = new Set();

    function walk(node) {
      if (!node.children) return;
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
