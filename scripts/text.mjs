// Inline elements stay in the original DOM. Only their surrounding text is translated.
export function fields($, visit) {
  function field(value, set) {
    const key = value.trim().replace(/\s+/g, ' ');
    if (!key) return;
    const result = visit(key);
    if (result && result !== key) set(value.replace(value.trim(), () => result));
  }
  function walk(node) {
    if (node.type === 'text')
      return field(node.data, (value) => {
        if (
          ['a', 'code', 'strong', 'em', 'kbd'].includes(node.prev?.name) &&
          /^[a-z0-9]/i.test(value)
        )
          value = ' ' + value;
        if (
          ['a', 'code', 'strong', 'em', 'kbd'].includes(node.next?.name) &&
          /[a-z0-9,:]$/i.test(value)
        )
          value += ' ';
        node.data = value;
      });
    if (
      !node.attribs ||
      ['script', 'style', 'pre', 'code', 'svg', 'astro-island', 'kbd', 'math'].includes(
        node.name
      ) ||
      node.attribs.translate === 'no'
    )
      return;
    for (const attr of ['alt', 'title', 'aria-label']) {
      if (node.attribs[attr]) field(node.attribs[attr], (value) => (node.attribs[attr] = value));
    }
    for (const child of node.children) walk(child);
  }
  walk($('body')[0]);
  const meta = $('meta[name=description]');
  field(meta.attr('content') || '', (value) => meta.attr('content', value));
}
