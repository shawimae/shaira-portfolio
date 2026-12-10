import { useState } from 'react'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import type { Media } from './content'
import { Lightbox } from './gallery'

type Collection = { title: string; items: Media[] }

const posterCollections: Collection[] = [
  {
    title: 'Carousel & Graphics',
    items: [
      { kind: 'image', title: 'Carousel and graphics collection', src: '/images/posters/carousel-and-graphics.png' },
      { kind: 'image', title: 'Re-Humanising Sample Grid', src: '/images/posters/re-humanising-sample-grid.jpg' },
    ],
  },
  {
    title: 'Flyers and Brandkits',
    items: [
      { kind: 'image', title: 'Chilli’s Gadget Shop', src: '/images/posters/chillis-flyer.jpg' },
      { kind: 'image', title: 'Elnarís', src: '/images/posters/elnaris-flyer.png' },
      { kind: 'image', title: 'Re-Humanising', src: '/images/posters/re-humanising-flyer.jpg' },
      { kind: 'image', title: 'A2ZENG Wellness services flyer', src: '/images/posters/a2zeng-wellness-services.png' },
      { kind: 'image', title: 'A2ZENG Wellness offer flyer', src: '/images/posters/a2zeng-wellness-offer.png' },
    ],
  },
  {
    title: 'Product Listings',
    items: [
      { kind: 'comparison', title: 'Product listing 1', src: '/images/posters/product-listing/product-listing-01-before.jpg', after: '/images/posters/product-listing/product-listing-01-after.png', alt: 'Before product photo', afterAlt: 'After product photo' },
      { kind: 'comparison', title: 'Product listing 2', src: '/images/posters/product-listing/product-listing-02-before.jpg', after: '/images/posters/product-listing/product-listing-02-after.png', alt: 'Before product photo', afterAlt: 'After product photo' },
      { kind: 'comparison', title: 'Product listing 3', src: '/images/posters/product-listing/product-listing-03-before.jpg', after: '/images/posters/product-listing/product-listing-03-after.png', alt: 'Before product photo', afterAlt: 'After product photo' },
      { kind: 'comparison', title: 'Product listing 4', src: '/images/posters/product-listing/product-listing-04-before.png', after: '/images/posters/product-listing/product-listing-04-after.png', alt: 'Before product photo', afterAlt: 'After product photo' },
      { kind: 'comparison', title: 'Product listing 5', src: '/images/posters/product-listing/product-listing-05-before.png', after: '/images/posters/product-listing/product-listing-05-after.jpg', alt: 'Before product photo', afterAlt: 'After product photo' },
    ],
  },
  {
    title: 'Fashion E-commerce AI Generation',
    items: [
      { kind: 'image', title: "Women's knee-high boots – AI product listing", src: '/images/posters/fashion-ecommerce-ai/fashion-ai-womens-boots.png', alt: "AI-generated fashion e-commerce product listing for women's black knee-high boots" },
      { kind: 'image', title: "Men's suede blazer – AI product listing", src: '/images/posters/fashion-ecommerce-ai/fashion-ai-mens-blazer.png', alt: "AI-generated fashion e-commerce product listing for a men's suede blazer" },
      { kind: 'image', title: "Men's waterproof parka – AI product listing", src: '/images/posters/fashion-ecommerce-ai/fashion-ai-mens-parka.png', alt: "AI-generated fashion e-commerce product listing for a men's waterproof parka" },
    ],
  },
]

const reelCollections: Collection[] = [
  { title: 'Human Reels', items: reelItems(1, 'Human reel') },
  { title: 'Fragrance Reels', items: reelItems(6, 'Fragrance reel') },
]

function reelItems(first: number, label: string): Media[] {
  return Array.from({ length: 5 }, (_, index) => {
    const file = `/videos/reels/reel-${first + index}`
    return { kind: 'video', src: `${file}.mp4`, poster: `${file}.jpg`, title: `${label} ${index + 1}` }
  })
}

export function PosterGallery() {
  return <CollectionGallery collections={posterCollections} />
}

export function ReelGallery() {
  return <CollectionGallery collections={reelCollections} reels />
}

function CollectionGallery({ collections, reels = false }: { collections: Collection[]; reels?: boolean }) {
  const [page, setPage] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const { title, items } = collections[page]

  return <div className="poster-gallery">
    <div className="poster-gallery-header">
      <div aria-live="polite">
        <h3 className={reels ? "sr-only" : undefined}>{title}</h3>
      </div>
      <div className="poster-gallery-controls" role="group" aria-label="Browse collections">
        <button className="button outline" type="button" disabled={page === 0} onClick={() => setPage(page - 1)}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
        <span aria-live="polite">{page + 1} / {collections.length}</span>
        <button className="button outline" type="button" disabled={page === collections.length - 1} onClick={() => setPage(page + 1)}>Next <ArrowRight size={16} aria-hidden="true" /></button>
      </div>
    </div>
    <div className={reels ? "poster-gallery-grid reel-gallery-grid" : page === 1 ? "poster-gallery-grid flyer-gallery-grid" : page === 2 ? "poster-gallery-grid product-listing-grid" : page === 3 ? "poster-gallery-grid fashion-ai-grid" : "poster-gallery-grid"}>
      {items.map((item, index) => <button type="button" key={item.src} aria-label={reels ? `Play ${item.title}` : item.title} onClick={() => setOpen(index)}>
        {item.kind === 'comparison' && item.after
          ? <div className="comparison-preview" aria-hidden="true">
            <div><img src={item.src} alt="" loading="lazy" decoding="async" /><span>Before</span></div>
            <div><img src={item.after} alt="" loading="lazy" decoding="async" /><span>After</span></div>
          </div>
          : <img src={item.poster ?? item.src} alt="" loading="lazy" decoding="async" />}
        {item.kind === 'comparison' && <span className="comparison-title">{item.title}</span>}
        {reels && <span className="reel-play" aria-hidden="true"><Play size={20} /></span>}
      </button>)}
    </div>
    {open !== null && <Lightbox items={items} start={open} close={() => setOpen(null)} hideTitle />}
  </div>
}
