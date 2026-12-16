import { readFile, writeFile } from 'node:fs/promises';

const ROOT = new URL('../', import.meta.url);
const STORE = 'https://backgroundpeople.gumroad.com';
const COLLECTIONS = {
  characters: { id: '0d548c4679fa4da3bccb2d938c000659', file: 'characters.js' },
  scifi: { id: '936bc74694ae4bc09a51ea77e0bada07', file: 'scifi-data.js', hue: 185, stats: ['TECH','THREAT','ENERGY','ARMOR','SPEED','RANGE'] },
  vehicles: { id: '472d4e7c36fd42ec84ceb159ef242b8f', file: 'vehicles-data.js', hue: 35, stats: ['POWER','ARMOR','SPEED','HANDLING','UTILITY','STYLE'] },
  animals: { id: '92b7197676534ca0ab3d52cddfe50de1', file: 'animals-data.js', hue: 110, stats: ['POWER','WILD','ENERGY','DEFENSE','SPEED','INSTINCT'] },
  potatoes: { id: 'd47d3de5e4184f2f839c76f632f68b20', file: 'potatoes-data.js', hue: 48, stats: ['POWER','CHAOS','ENERGY','DEFENSE','SPEED','STARCH'] }
};

const request = async url => {
  const response = await fetch(url, { headers: { 'user-agent': 'Jungle-Jim-site-catalog-updater/1.0', accept: 'application/json,text/html' } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
};

const decodeHtml = value => value
  .replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&')
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>');

const oneLine = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const js = value => JSON.stringify(value).replaceAll('</script', '<\\/script');

async function gumroadProducts() {
  const html = await (await request(`${STORE}/`)).text();
  const match = html.match(/<div id="app" data-page="([\s\S]*?)"><\/div>/);
  if (!match) throw new Error('Could not locate Gumroad storefront data.');
  const page = JSON.parse(decodeHtml(match[1]));
  const section = page.props.sections.find(item => item.type === 'SellerProfileProductsSection');
  if (!section) throw new Error('Could not locate Gumroad product section.');
  const products = [...section.search_results.products];
  const total = section.search_results.total;
  for (let from = products.length; from < total; from += 9) {
    const params = new URLSearchParams({
      sort: section.default_product_sort || 'newest', section_id: section.id,
      user_id: page.props.creator_profile.external_id, from: String(from)
    });
    const data = await (await request(`${STORE}/products/search?${params}`)).json();
    products.push(...(data.products || data.search_results?.products || []));
  }
  return [...new Map(products.map(product => [product.id || product.url, product])).values()].slice(0, total);
}

function classify(product) {
  const text = `${product.name} ${product.tags?.join?.(' ') || ''}`.toLowerCase();
  if (/(add[ -]?on|exporter|browser|ripper|tool|sync|unconcatenator|png|mp4|empty|grid|booler)/.test(text)) return 'software';
  if (/(people|person|character|zombie|worker|crowd|mob|dinosaur)/.test(text)) return 'characters';
  if (/(material|texture|hdri|skybox|planet)/.test(text)) return 'materials';
  if (/(spaceship|vehicle|truck|city|building|rock|tree|cave|environment|landscape|town)/.test(text)) return 'environments';
  return 'props';
}

function iconFor(product, category) {
  const text = product.name.toLowerCase();
  if (/animal|dinosaur/.test(text)) return 'animal';
  if (/people|character|worker|zombie|crowd/.test(text)) return 'people';
  if (/space|alien|sci-fi|cyberpunk|hologram/.test(text)) return 'space';
  if (/rock|planet/.test(text)) return 'rocks';
  if (/tree|plant/.test(text)) return 'trees';
  if (/material|texture|hdri|skybox/.test(text)) return 'scifi';
  if (category === 'software') return /library|browser/.test(text) ? 'library' : 'frames';
  return 'things';
}

function priceFor(product) {
  if (!product.price_cents) return 'FREE';
  const symbols = { eur: '€', usd: '$', gbp: '£' };
  const amount = (product.price_cents / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  return `${symbols[String(product.currency_code).toLowerCase()] || String(product.currency_code).toUpperCase() + ' '}${amount}${product.is_pay_what_you_want ? '+' : ''}`;
}

function tagFor(product, category) {
  const name = product.name.toUpperCase();
  if (name.includes('FREE')) return 'FREE DOWNLOAD';
  const defaults = { software: 'BLENDER TOOL', characters: 'CHARACTERS', environments: '3D ENVIRONMENT', materials: 'MATERIAL PACK', props: '3D ASSET PACK' };
  return defaults[category];
}

function descriptionFor(product) {
  const name = product.name.replace(/\s*[|–—].*$/, '').replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  return `Get ${name} from Jungle Jim's Gumroad store.`;
}

async function writeProducts(products) {
  const featured = new Set(['backgroundpeople-add-on-for-blender', 'fbx-asset-library-blender-addon', 'tree-collection-blender']);
  const records = products.map(product => {
    const category = classify(product);
    const cleanUrl = product.url.replace(/\?.*$/, '');
    return {
      name: product.name, price: priceFor(product), category, tag: tagFor(product, category),
      icon: iconFor(product, category), image: product.thumbnail_url || '', desc: descriptionFor(product),
      url: cleanUrl, ...(featured.has(product.permalink) ? { featured: true } : {})
    };
  });
  const lines = records.map(record => js(record));
  const output = `// Live public catalog generated from ${STORE}/ on ${new Date().toISOString().slice(0, 10)}.\n` +
    `window.CATEGORIES={software:'Add-ons / Software',characters:'Characters',environments:'Environments',materials:'Materials & Textures',props:'Props & Asset Packs'};\n` +
    `window.PRODUCTS=[\n${lines.join(',\n')}\n];\n`;
  await writeFile(new URL('products.js', ROOT), output);
}

async function collectionModels(id) {
  let url = `https://api.sketchfab.com/v3/collections/${id}/models?count=24`;
  const models = [];
  while (url) {
    const data = await (await request(url)).json();
    models.push(...data.results);
    url = data.next;
  }
  return [...new Map(models.map(model => [model.uid, model])).values()];
}

function thumbnailFor(model) {
  const images = model.thumbnails?.images || [];
  return [...images].sort((a, b) => Math.abs((a.width || 0) - 720) - Math.abs((b.width || 0) - 720))[0]?.url || '';
}

function count(value) {
  const number = Number(value || 0);
  if (number >= 1e6) return `${(number / 1e6).toFixed(1).replace('.0', '')}M`;
  if (number >= 1e3) return `${(number / 1e3).toFixed(1).replace('.0', '')}k`;
  return String(number);
}

async function writeCollections(all) {
  const characters = all.characters;
  const path = new URL('characters.js', ROOT);
  const current = await readFile(path, 'utf8');
  const marker = 'const metadataReady=';
  const remainder = current.slice(current.indexOf(marker));
  const fighterLines = characters.map(model => `[${js(model.uid)},${js(model.name)}]`);
  await writeFile(path, `const FIGHTERS = [\n${fighterLines.join(',\n')}\n].map(([id,name])=>({id,name}));\n${remainder}`);

  for (const [key, config] of Object.entries(COLLECTIONS)) {
    if (key === 'characters') continue;
    const models = all[key];
    const archive = models.map(model => [model.uid, model.name]);
    const note = `${models.length} current public models from Jungle Jim's live ${key === 'scifi' ? 'Sci-Fi' : key[0].toUpperCase() + key.slice(1)} collection.`;
    const output = `window.ARCHIVE_CONFIG=${js({ hue: config.hue, stats: config.stats, note })};\nwindow.ARCHIVE_MODELS=${js(archive)};\n`;
    await writeFile(new URL(config.file, ROOT), output);
  }

  const unique = new Map(Object.values(all).flat().map(model => [model.uid, model]));
  const metadata = {};
  for (const model of unique.values()) {
    metadata[model.uid] = {
      desc: oneLine(model.description) || 'No model description has been provided.',
      tags: (model.tags || []).map(tag => tag.name).filter(Boolean), thumb: thumbnailFor(model),
      tri: count(model.faceCount), vert: count(model.vertexCount)
    };
  }
  await writeFile(new URL('model-metadata.js', ROOT), `window.MODEL_METADATA=${js(metadata)};\n`);
}

const modelsOnly = process.argv.includes('--models-only');
const productsOnly = process.argv.includes('--products-only');
const products = modelsOnly ? [] : await gumroadProducts();
if (!modelsOnly) await writeProducts(products);
const collections = {};
if (!productsOnly) {
  for (const [key, config] of Object.entries(COLLECTIONS)) collections[key] = await collectionModels(config.id);
  await writeCollections(collections);
}
console.log(JSON.stringify({ products: products.length, models: Object.fromEntries(Object.entries(collections).map(([key, value]) => [key, value.length])), uniqueModels: new Set(Object.values(collections).flat().map(model => model.uid)).size }, null, 2));
