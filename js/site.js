import vibe from '/node_modules/@ape-egg/vibe/index.js';
import codie from '/node_modules/@ape-egg/codie/codie.js';
import { highlight } from '/node_modules/@ape-egg/codie/highlight.js';

const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };

const attrsOf = (crow) => Object.keys(crow).filter((key) => crow[key]);

const markup = ({ crow, classBased }) => {
  const tag = classBased ? 'div' : 'crow';
  const props = classBased
    ? ` class="${['crow', ...attrsOf(crow)].join(' ')}"`
    : attrsOf(crow)
        .map((attr) => ` ${attr}`)
        .join('');
  return `<${tag}${props}>\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</${tag}>`;
};

const refresh = () => {
  $.demo.classes = ['crow', ...attrsOf($.demo.crow)].join(' ');
  $.demo.code = markup($.demo);
};

const toggleCrow = (prop, on) => {
  $.demo.crow[prop] = on;
  if (on && opposite[prop]) $.demo.crow[opposite[prop]] = false;
  refresh();
};

const toggleClassBased = (on) => {
  $.demo.classBased = on;
  refresh();
};

Object.assign(globalThis, { highlight, toggleCrow, toggleClassBased });

const crow = { up: false, right: false, down: false, left: false, vertical: false };

window.$ = vibe({
  page: { name: location.pathname.slice(1) || 'home' },
  demo: { tutorial: false, square: true, classBased: false, crow, classes: 'crow', code: markup({ crow }) }
});

customElements.define(
  'site-page',
  class extends HTMLElement {
    connectedCallback() {
      this.querySelectorAll('codie, [codie]').forEach((el) => codie({ el }));
    }
  }
);
